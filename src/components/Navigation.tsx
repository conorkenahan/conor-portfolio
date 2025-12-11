'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-light">
          Conor Kenahan
        </Link>
        <div className="flex gap-8">
          <Link 
            href="/" 
            className={`${pathname === '/' ? 'text-black' : 'text-gray-500'} hover:text-black transition-colors`}
          >
            Music
          </Link>
          <Link 
            href="/photography" 
            className={`${pathname === '/photography' ? 'text-black' : 'text-gray-500'} hover:text-black transition-colors`}
          >
            Photography
          </Link>
        </div>
      </div>
    </nav>
  )
}