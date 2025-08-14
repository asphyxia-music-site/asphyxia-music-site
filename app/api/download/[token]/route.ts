
import { NextRequest, NextResponse } from 'next/server'
import { verifyDownloadToken } from '@/lib/tokens'
import { getProductById } from '@/lib/products'

export async function GET(_: NextRequest, { params }: { params: { token: string }}) {
  try {
    const payload = verifyDownloadToken(params.token)
    const productId = payload.productIds[0]
    const product = productId && getProductById(productId)
    if (!product) return new NextResponse('Invalid token', { status: 400 })

    // Placeholder binary for demo. Replace with secure storage fetch (S3/R2/Supabase).
    const data = Buffer.from(`Download placeholder for ${product.title}. Replace logic to stream real file by key: ${product.fileKey}`)
    return new NextResponse(data, {
      status: 200,
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${product.title.replace(/\s+/g,'-')}.txt"`
      }
    })
  } catch (e: any) {
    return new NextResponse('Token invalid or expired', { status: 400 })
  }
}
