import { useState } from 'react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#080914]/75 backdrop-blur-2xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#home" onClick={close} className="group flex items-center gap-3" aria-label="Arclight home">
          <span className="brand-mark">A</span>
          <span className="text-[15px] font-bold tracking-[.2em] text-white">ARCLIGHT<span className="text-violet-400">.</span></span>
        </a>
        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {navItems.map(item => <a key={item.label} href={item.href} className="nav-link">{item.label}</a>)}
        </nav>
        <a href="#contact" className="hidden rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition hover:border-violet-300/60 hover:bg-violet-400/10 md:inline-flex">
          LET'S TALK <span className="ml-2 text-violet-300">↗</span>
        </a>
        <button onClick={() => setOpen(v => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-white md:hidden">
          {open ? <span className="text-2xl leading-none">×</span> : <span className="text-xl leading-none">☰</span>}
        </button>
      </div>
      {open && <nav className="border-t border-white/10 bg-[#0b0c1c] px-5 py-4 md:hidden" aria-label="Mobile navigation">
        <div className="mx-auto flex max-w-7xl flex-col gap-1">
          {navItems.map(item => <a key={item.label} href={item.href} onClick={close} className="rounded-lg px-3 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white">{item.label}</a>)}
          <a href="#contact" onClick={close} className="mt-2 rounded-lg bg-violet-500 px-4 py-3 text-center text-sm font-semibold text-white">Let's talk ↗</a>
        </div>
      </nav>}
    </header>
  )
}
