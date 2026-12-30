const socials = [
  { label: 'Instagram', symbol: 'ig', url: 'https://instagram.com' },
  { label: 'LinkedIn', symbol: 'in', url: 'https://linkedin.com' },
  { label: 'GitHub', symbol: 'gh', url: 'https://github.com' },
]

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/[0.08] bg-[#070811]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="#home" className="flex items-center gap-3"><span className="brand-mark">A</span><span className="text-sm font-bold tracking-[.2em] text-white">ARCLIGHT.</span></a>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">Independent creative development for brands with ideas worth bringing to life. Thoughtful design, precise code, memorable experiences.</p>
          <div className="mt-6 flex gap-2">
            {socials.map(s => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-xs font-bold text-slate-300 transition hover:border-violet-300/60 hover:bg-violet-400/10 hover:text-white">{s.symbol}</a>)}
          </div>
        </div>
        <div>
          <h3 className="footer-heading">EXPLORE</h3>
          <div className="mt-5 flex flex-col gap-3">
            <a className="footer-link" href="#home">Home</a><a className="footer-link" href="#about">About</a><a className="footer-link" href="#expertise">Expertise</a>
          </div>
        </div>
        <div>
          <h3 className="footer-heading">GET IN TOUCH</h3>
          <p className="mt-5 text-sm leading-7 text-slate-400">Have a project in mind?<br />Let's make something remarkable.</p>
          <a href="mailto:hello@example.com" className="mt-3 inline-flex text-sm font-semibold text-violet-300 transition hover:text-white">hello@example.com ↗</a>
        </div>
      </div>
      <div className="border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-[11px] tracking-wide text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} ARCLIGHT STUDIO. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED WITH INTENTION · BUILT WITH PRECISION</span>
        </div>
      </div>
    </footer>
  )
}
