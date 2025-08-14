
import { getProductById, currency } from '@/lib/products'
import { stripe } from '@/lib/stripe'
import { redirect } from 'next/navigation'

export default async function CheckoutPage({ searchParams }: { searchParams: { productId?: string }}) {
  const productId = searchParams.productId
  const product = productId ? getProductById(productId) : undefined
  if (!product) return redirect('/')

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{
      price_data: {
        currency,
        product_data: { name: product.title },
        unit_amount: product.priceCents
      },
      quantity: 1
    }],
    success_url: `${process.env.PUBLIC_BASE_URL}/thanks?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.PUBLIC_BASE_URL}/?canceled=1`,
    metadata: { productId: product.id }
  })
  redirect(session.url!)
}
