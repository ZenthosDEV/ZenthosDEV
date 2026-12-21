'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { LockKeyhole, Menu, X } from 'lucide-react'

interface NavBarProps { className?: string }

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/darkvale', label: 'DARKVALE' },
  { href: '/news', label: 'News' },
  { href: '/account', label: 'Account', locked: true },
]

const NavBar = ({ className = '' }: NavBarProps) => {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav aria-label="Main navigation" className={`relative z-30 mx-auto mb-8 flex w-full justify-center px-4 ${className}`.trim()}>
      <div className="flex w-full max-w-max items-center rounded-full border border-white/10 bg-[#101010]/75 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,.28)] backdrop-blur-xl">
        <button type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 md:hidden">
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <div className={`${menuOpen ? 'flex' : 'hidden'} absolute left-4 right-4 top-[calc(100%+10px)] flex-col gap-1 rounded-2xl border border-white/10 bg-[#111]/95 p-2 shadow-2xl backdrop-blur-xl md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          {navItems.map(({ href, label, locked }) => {
            const isActive = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))
            return (
              <Link key={href} href={href} aria-current={isActive ? 'page' : undefined} onClick={() => setMenuOpen(false)} className={`flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium tracking-wide transition-colors ${isActive ? 'bg-white/12 text-white' : 'text-white/65 hover:bg-white/[0.07] hover:text-white'}`}>
                {locked && <LockKeyhole size={13} strokeWidth={1.8} aria-hidden="true" />}
                {label}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export default NavBar
