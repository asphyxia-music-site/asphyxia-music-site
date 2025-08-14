
import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Asphyxia Records',
  description: 'Official store — demo listens, instant purchase, auto email delivery.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="p-6 sticky top-0 backdrop-blur bg-black/30 border-b border-white/10">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <a href="/" className="text-2xl font-extrabold">Asphyxia Records</a>
            <nav className="flex gap-4 text-sm text-gray-300">
              <a href="/">Store</a>
              <a href="/thanks">Thanks</a>
            </nav>
          </div>
        </header>
        <main className="max-w-5xl mx-auto p-6">{children}</main>
        <footer className="max-w-5xl mx-auto p-6 text-sm text-gray-500">© {new Date().getFullYear()} Asphyxia Records</footer>
      </body>
    </html>
  )
}
