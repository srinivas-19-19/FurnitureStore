import React, { useEffect, useState } from 'react'
import { Heart, Menu, Search, ShoppingCart } from 'lucide-react'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Showroom', href: '#showroom' },
  { label: 'Collection', href: '#collection' },
  { label: 'Atelier', href: '#atelier' },
]

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18)
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div
          className={`rounded-full border border-white/60 px-4 py-3 transition-all duration-500 md:px-6 ${
            isScrolled
              ? 'bg-[rgba(255,249,241,0.82)] shadow-showroom backdrop-blur-2xl'
              : 'bg-[rgba(255,251,246,0.56)] backdrop-blur-xl'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <a href="#home" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-[linear-gradient(145deg,#c59769,#7a5235)] text-sm font-mono font-bold uppercase tracking-[0.28em] text-white shadow-float">
                AA
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-bronze">Furniture studio</p>
                <p className="text-lg font-serif leading-none text-ink">Aera Atelier</p>
              </div>
            </a>

            <div className="hidden items-center gap-8 lg:flex">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[11px] font-semibold uppercase tracking-[0.28em] text-smoke transition-colors duration-300 hover:text-bronze"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-5 text-smoke sm:flex">
              <button type="button" aria-label="Search" className="transition-colors hover:text-bronze">
                <Search size={18} />
              </button>
              <button type="button" aria-label="Wishlist" className="transition-colors hover:text-bronze">
                <Heart size={18} />
              </button>
              <button type="button" aria-label="Cart" className="relative transition-colors hover:text-bronze">
                <ShoppingCart size={18} />
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-bronze text-[9px] font-bold text-white">
                  3
                </span>
              </button>
            </div>

            <button
              type="button"
              className="rounded-full border border-[rgba(111,83,58,0.12)] bg-[rgba(255,251,246,0.8)] p-3 text-ink transition-colors hover:text-bronze lg:hidden"
              aria-label="Toggle menu"
              onClick={() => setIsOpen((current) => !current)}
            >
              <Menu size={18} />
            </button>
          </div>

          {isOpen && (
            <div className="mt-4 rounded-[1.5rem] border border-white/60 bg-[rgba(255,250,244,0.78)] p-4 shadow-showroom lg:hidden">
              <div className="flex flex-col gap-3">
                {navigation.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="rounded-2xl border border-[rgba(111,83,58,0.08)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-smoke transition-colors hover:text-bronze"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
