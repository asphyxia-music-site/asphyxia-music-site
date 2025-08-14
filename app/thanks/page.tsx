
import Link from 'next/link'

export default function ThanksPage({ searchParams }: { searchParams: { session_id?: string }}) {
  const paid = !!searchParams.session_id
  return (
    <div className="card p-8 flex flex-col gap-4 items-start">
      <h1 className="text-3xl font-extrabold">Thank you!</h1>
      {paid ? (
        <p>Payment received. Your download link and a discount code for your next purchase will arrive by email within a minute.</p>
      ) : (
        <p>No session detected, but if you completed payment you’ll get an email shortly.</p>
      )}
      <Link href="/" className="btn">Back to Store</Link>
    </div>
  )
}
