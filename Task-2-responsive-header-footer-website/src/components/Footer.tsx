const footerGroups = [
  { title: 'Explore', links: [{ label: 'Home', href: '#home' }, { label: 'About us', href: '#about' }, { label: 'Our services', href: '#services' }] },
  { title: 'Support', links: [{ label: 'Contact', href: '#contact' }, { label: 'Help center', href: '#contact' }, { label: 'FAQs', href: '#contact' }] },
]

const socials = [
  { label: 'Instagram', mark: 'ig', href: 'https://www.instagram.com/' },
  { label: 'LinkedIn', mark: 'in', href: 'https://www.linkedin.com/' },
  { label: 'X', mark: '𝕏', href: 'https://x.com/' },
]

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-300">
      <div className="site-container grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-10 lg:py-16">
        <div>
          <a href="#home" className="mb-4 inline-flex items-center gap-2.5 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-500 text-white">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2"><path d="M12 2.8 14.7 9.3 21.2 12l-6.5 2.7L12 21.2l-2.7-6.5L2.8 12l6.5-2.7L12 2.8Z" strokeLinejoin="round" /></svg>
            </span>
            <span className="text-lg font-bold tracking-tight">northstar.</span>
          </a>
          <p className="max-w-xs text-sm leading-7 text-slate-400">
            Thoughtful digital experiences start with a strong foundation. Build, grow, and move forward with confidence.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} className="grid h-9 w-9 place-items-center rounded-full border border-slate-700 text-xs font-bold text-slate-300 transition hover:border-blue-400 hover:bg-blue-500 hover:text-white">
                {social.mark}
              </a>
            ))}
          </div>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h2 className="mb-5 text-sm font-semibold text-white">{group.title}</h2>
            <ul className="space-y-3">
              {group.links.map((link) => (
                <li key={link.label}><a href={link.href} className="text-sm text-slate-400 transition hover:text-white">{link.label}</a></li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="mb-5 text-sm font-semibold text-white">Stay in the loop</h2>
          <p className="mb-4 text-sm leading-6 text-slate-400">Get occasional updates and ideas delivered to your inbox.</p>
          <form className="flex gap-2" onSubmit={(event) => { event.preventDefault(); alert('Thanks for subscribing! Connect this form to your email service to collect subscriptions.') }}>
            <label className="sr-only" htmlFor="email">Email address</label>
            <input id="email" type="email" required placeholder="Your email" className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400" />
            <button type="submit" className="rounded-xl bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-400">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="site-container flex flex-col gap-3 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Northstar. All rights reserved.</p>
          <div className="flex gap-5"><a href="#contact" className="hover:text-white">Privacy</a><a href="#contact" className="hover:text-white">Terms</a></div>
        </div>
      </div>
    </footer>
  )
}
