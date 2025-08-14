
import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { resend, FROM_EMAIL } from '@/lib/resend'
import { signDownloadToken } from '@/lib/tokens'
import { getProductById } from '@/lib/products'

export async function POST(req: NextRequest) {
  const sig = req.headers.get('stripe-signature') as string
  const buf = await req.text()
  let event
  try {
    event = stripe.webhooks.constructEvent(buf, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err: any) {
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as any
    const email = session.customer_details?.email
    const productId = session.metadata?.productId as string | undefined
    if (email && productId) {
      const token = signDownloadToken(email, [productId])
      const product = getProductById(productId)
      const discount = process.env.NEXT_PURCHASE_DISCOUNT || 'ASYX10'
      const downloadUrl = `${process.env.PUBLIC_BASE_URL}/api/download/${token}`
      // Send email
      await resend.emails.send({
        from: FROM_EMAIL,
        to: email,
        subject: `Your ${product?.title} download + ${discount} discount for next time`,
        html: `
          <h2>Thanks for your purchase!</h2>
          <p>Your download link (valid 7 days): <a href="${downloadUrl}">${downloadUrl}</a></p>
          <p>Use code <b>${discount}</b> at checkout next time for a discount.</p>
        `
      })
    }
  }

  return NextResponse.json({ received: true })
}

export const config = {
  api: { bodyParser: false }
} as any
