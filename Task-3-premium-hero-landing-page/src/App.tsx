import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'

const skills = ['Creative direction', 'Interface design', 'React development', 'Motion & interaction']

function App() {
  const [ctaPressed, setCtaPressed] = useState(false)

  return (
    <div className="min-h-screen overflow-hidden bg-[#080914] text-white">
      <Header />
      <main>
        <section id="home" className="hero-shell relative flex min-h-[790px] items-center pt-28 sm:min-h-[850px]">
          <div className="mesh mesh-one" /><div className="mesh mesh-two" /><div className="mesh mesh-three" />
          <div className="noise-layer" />
          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:gap-8 lg:pt-20">
            <div className="hero-copy">
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.055] px-3 py-2 shadow-2xl shadow-violet-950/20 backdrop-blur-xl">
                <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" /></span>
                <span className="text-[10px] font-semibold tracking-[.16em] text-slate-200 sm:text-[11px]">AVAILABLE FOR SELECT PROJECTS</span>
              </div>
              <p className="mb-5 text-xs font-semibold tracking-[.28em] text-violet-300">INDEPENDENT CREATIVE DEVELOPER</p>
              <h1 className="max-w-3xl text-[clamp(3.4rem,8vw,6.8rem)] font-semibold leading-[.98] tracking-[-.065em] text-white">
                Ideas into<br /><span className="gradient-text italic">experiences.</span>
              </h1>
              <p className="mt-8 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                I design and build digital experiences that feel as good as they function — bringing bold ideas to life through design, code, and motion.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a href="#expertise" onClick={() => setCtaPressed(true)} className={`cta-button ${ctaPressed ? 'cta-pressed' : ''}`}>Explore my work <span className="ml-4 text-lg">↗</span></a>
                <a href="#about" className="group inline-flex items-center gap-3 px-2 py-3 text-sm font-medium text-slate-300 transition hover:text-white">Discover the studio <span className="transition group-hover:translate-x-1">→</span></a>
              </div>
              <div className="mt-16 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-7">
                <div><p className="text-2xl font-semibold tracking-tight text-white">Design<span className="text-violet-400">+</span></p><p className="mt-1 text-[10px] tracking-[.16em] text-slate-500">THOUGHTFUL BY NATURE</p></div>
                <div><p className="text-2xl font-semibold tracking-tight text-white">Code<span className="text-violet-400">+</span></p><p className="mt-1 text-[10px] tracking-[.16em] text-slate-500">BUILT TO PERFORM</p></div>
                <div><p className="text-2xl font-semibold tracking-tight text-white">Motion<span className="text-violet-400">+</span></p><p className="mt-1 text-[10px] tracking-[.16em] text-slate-500">MADE TO FEEL ALIVE</p></div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[510px] lg:ml-auto">
              <div className="orbital orbital-a" /><div className="orbital orbital-b" />
              <div className="art-panel relative aspect-[.91] overflow-hidden rounded-[2rem] border border-white/10 bg-[#111329]/70 shadow-[0_35px_120px_rgba(89,54,180,.25)] backdrop-blur-xl">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(139,92,246,.25),transparent_55%),linear-gradient(145deg,rgba(255,255,255,.06),transparent_48%)]" />
                <div className="absolute left-7 top-7 flex items-center gap-2 text-[9px] font-semibold tracking-[.2em] text-slate-400"><span className="h-1.5 w-1.5 rounded-full bg-violet-400" /> CREATIVE SYSTEM / 001</div>
                <div className="art-ring ring-outer" /><div className="art-ring ring-middle" /><div className="art-ring ring-inner" />
                <div className="absolute left-1/2 top-[43%] grid h-36 w-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-gradient-to-br from-violet-300/30 via-indigo-500/20 to-cyan-300/10 shadow-[0_0_90px_rgba(139,92,246,.45)] backdrop-blur-md sm:h-44 sm:w-44">
                  <div className="h-24 w-24 rounded-full border border-white/30 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,.85),rgba(196,181,253,.3)_22%,rgba(99,102,241,.2)_48%,rgba(15,17,42,.8)_75%)] shadow-[inset_-15px_-20px_35px_rgba(0,0,0,.4),0_0_45px_rgba(167,139,250,.6)] sm:h-28 sm:w-28" />
                </div>
                <div className="absolute right-7 top-[28%] h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_18px_5px_rgba(103,232,249,.5)]" />
                <div className="absolute bottom-7 left-7 right-7">
                  <div className="mb-3 flex items-center justify-between"><span className="text-[9px] tracking-[.2em] text-slate-500">VISUAL EXPERIMENT</span><span className="text-[9px] text-violet-300">01 / 04</span></div>
                  <div className="h-px bg-gradient-to-r from-violet-400/70 via-white/20 to-transparent" />
                  <p className="mt-4 text-2xl font-light tracking-tight text-white sm:text-3xl">Beyond the <span className="font-semibold italic">ordinary.</span></p>
                  <p className="mt-2 text-xs tracking-wide text-slate-400">A little imagination changes everything.</p>
                </div>
              </div>
              <div className="float-card absolute -left-4 bottom-20 rounded-2xl border border-white/10 bg-[#17182d]/90 p-4 shadow-2xl backdrop-blur-xl sm:-left-12">
                <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-400 to-indigo-600 text-sm font-bold">A.</div><div><p className="text-xs font-semibold text-white">Alex Morgan</p><p className="mt-1 text-[10px] text-slate-400">Designer & Developer</p></div></div>
              </div>
              <div className="absolute -right-2 top-24 rounded-xl border border-white/10 bg-[#17182d]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:-right-8">
                <p className="text-[9px] tracking-[.16em] text-slate-500">CURRENT FOCUS</p><p className="mt-1 text-xs font-semibold text-white">Digital experiences ✳</p>
              </div>
            </div>
          </div>
          <a href="#about" className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] tracking-[.2em] text-slate-500 transition hover:text-white"><span className="h-8 w-px bg-gradient-to-b from-violet-400 to-transparent" /> SCROLL TO EXPLORE</a>
        </section>

        <section id="about" className="relative border-t border-white/[0.07] bg-[#0b0c19] py-24 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-[.8fr_1.2fr] md:items-start">
            <div><p className="section-kicker">01 / A LITTLE ABOUT ME</p><h2 className="mt-5 text-4xl font-semibold tracking-[-.04em] text-white sm:text-5xl">Crafting with<br /><span className="gradient-text italic">purpose.</span></h2></div>
            <div className="max-w-2xl"><p className="text-lg leading-9 text-slate-300">I believe the best digital work lives at the intersection of clarity and character. Every detail has a reason, every interaction has a rhythm, and every experience should leave a lasting impression.</p><div className="mt-8 flex flex-wrap gap-2">{skills.map(skill => <span key={skill} className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-xs text-slate-300">{skill}</span>)}</div></div>
          </div>
        </section>

        <section id="expertise" className="relative py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="section-kicker">02 / WHAT I BRING</p>
            <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><h2 className="max-w-xl text-4xl font-semibold tracking-[-.04em] text-white sm:text-5xl">Small details.<br /><span className="gradient-text italic">Big difference.</span></h2><p className="max-w-sm text-sm leading-7 text-slate-400">A considered approach from the first sketch to the final interaction.</p></div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {[
                ['✳','Creative direction','A clear visual language that gives every idea its own personality.'],
                ['◈','Interface design','Intuitive, elegant layouts shaped around the people using them.'],
                ['⌘','Frontend craft','Responsive, accessible interfaces brought to life with clean code.'],
              ].map(([icon,title,description],i) => <article key={title} className="group rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-300/30 hover:bg-violet-400/[0.045]"><span className="grid h-12 w-12 place-items-center rounded-xl border border-violet-300/20 bg-violet-400/10 text-xl text-violet-200">{icon}</span><p className="mt-8 text-[10px] tracking-[.2em] text-slate-600">0{i+1}</p><h3 className="mt-2 text-xl font-semibold text-white">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{description}</p><span className="mt-7 inline-block text-sm text-violet-300 transition group-hover:translate-x-1">Explore ↗</span></article>)}
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 sm:px-8 sm:pb-28">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-violet-300/15 bg-[radial-gradient(ellipse_at_80%_0%,rgba(139,92,246,.28),transparent_45%),linear-gradient(120deg,#17152d,#101326_60%,#15112a)] px-7 py-14 text-center sm:px-14 sm:py-20">
            <p className="section-kicker">HAVE SOMETHING IN MIND?</p><h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-.04em] text-white sm:text-5xl">Let's create something <span className="gradient-text italic">meaningful.</span></h2><p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400">Have an idea, a challenge, or just want to say hello? My inbox is open.</p><a href="mailto:hello@example.com" className="cta-button mt-9">Start a conversation <span className="ml-4">↗</span></a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
