'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { github } from '@/lib/portfolio'

const links = [{ href: '/', label: 'Home' }, { href: '/about', label: 'About' }, { href: '/projects', label: 'Projects' }, { href: '/skills', label: 'Skills & Services' }, { href: '/contact', label: 'Contact' }]
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  return <header className="site-header"><div className="nav-inner shell">
    <Link className="wordmark" href="/" onClick={() => setOpen(false)} aria-label="Talent Chiradza, home"><span className="mark">T<span>.</span></span><span className="wordmark-name">TALENT<br />CHIRADZA<span>.</span></span></Link>
    <nav className={open ? 'navigation open' : 'navigation'} aria-label="Main navigation">{links.map(link => <Link key={link.href} href={link.href} className={pathname === link.href ? 'active' : ''} onClick={() => setOpen(false)}>{link.label}</Link>)}<a className="nav-github" href={github} target="_blank" rel="noreferrer">View my GitHub <ArrowUpRight size={15} /></a></nav>
    <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </div></header>
}
