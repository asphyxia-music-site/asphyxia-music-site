
import ProductCard from '@/components/ProductCard'
import { tracks, packs } from '@/lib/products'

export default function Page() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...packs, ...tracks].map(p => (
        <ProductCard key={p.id} product={p} type={'tracks' in p ? 'pack':'track'} />
      ))}
    </div>
  )
}
