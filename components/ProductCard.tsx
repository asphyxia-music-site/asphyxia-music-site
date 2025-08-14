
import Link from 'next/link'
import AudioPlayer from './AudioPlayer'
import { currency } from '@/lib/products'

export default function ProductCard({ product, type }: { product: any, type: 'track'|'pack' }) {
  return (
    <div className="card p-4 flex flex-col gap-3">
      <img src={product.artwork} alt={product.title} className="rounded-xl w-full h-56 object-cover" />
      <div className="text-xl font-bold">{product.title}</div>
      <div className="text-sm text-gray-400">{product.description}</div>
      <AudioPlayer src={product.demoSrc} />
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold">{(product.priceCents/100).toLocaleString(undefined, { style: 'currency', currency })}</div>
        <Link href={`/checkout?productId=${product.id}`} className="btn">Buy</Link>
      </div>
    </div>
  )
}
