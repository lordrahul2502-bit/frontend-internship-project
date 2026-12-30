import Header from './components/Header'
import Footer from './components/Footer'

const features = [
  { number: '01', title: 'Responsive by design', description: 'A flexible layout that adapts smoothly to phones, tablets, laptops, and large screens.', icon: '◫' },
  { number: '02', title: 'Simple navigation', description: 'Clear navigation helps visitors find the information they need without friction.', icon: '⌘' },
  { number: '03', title: 'Built to grow', description: 'Reusable components and shared layout containers make future pages easier to add.', icon: '↗' },
]

function App() {
  return (
    <>
      <Header />
      <main id="home">
        <section className="hero-grid overflow-hidden">
          <div className="site-container relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:py-32">
            <div className="relative z-10">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                <span className="h-2 w-2 rounded-full bg-blue-500" /> A better way to build online
              </span>
              <h1 className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Make room for <span className="text-blue-600">what’s next.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                A clean, responsive website foundation with thoughtful navigation, useful content sections, and a footer that brings everything together.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#services" className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">Explore features ↗</a>
                <a href="#about" className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">Learn more</a>
              </div>
              <div className="mt-12 flex items-center gap-4 text-xs font-medium text-slate-500">
                <div className="flex -space-x-2"><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-blue-100 text-blue-700">R</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-violet-100 text-violet-700">D</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-amber-100 text-amber-700">+</span></div>
                <span>Designed for every screen size</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-blue-100 via-indigo-50 to-cyan-100 blur-2xl" />
              <div className="relative rounded-3xl border border-white bg-white p-4 shadow-2xl shadow-slate-300/50 sm:p-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-rose-300"/><span className="h-2.5 w-2.5 rounded-full bg-amber-300"/><span className="h-2.5 w-2.5 rounded-full bg-emerald-300"/></div>
                  <span className="text-[10px] font-semibold tracking-widest text-slate-400">YOUR WORKSPACE</span>
                  <span className="text-slate-300">•••</span>
                </div>
                <div className="grid grid-cols-[58px_1fr] gap-4 pt-5">
                  <div className="space-y-3 rounded-2xl bg-slate-50 p-2.5">
                    <div className="h-8 rounded-lg bg-blue-600"/><div className="h-7 rounded-lg bg-slate-200"/><div className="h-7 rounded-lg bg-slate-200"/><div className="h-7 rounded-lg bg-slate-200"/>
                  </div>
                  <div>
                    <div className="h-3 w-24 rounded-full bg-slate-200"/><div className="mt-2 h-2 w-36 rounded-full bg-slate-100"/>
                    <div className="mt-6 grid grid-cols-2 gap-3"><div className="rounded-xl bg-blue-50 p-3"><div className="h-2 w-10 rounded bg-blue-200"/><div className="mt-4 h-5 w-14 rounded bg-blue-500"/></div><div className="rounded-xl bg-violet-50 p-3"><div className="h-2 w-10 rounded bg-violet-200"/><div className="mt-4 h-5 w-14 rounded bg-violet-400"/></div></div>
                    <div className="mt-4 rounded-xl border border-slate-100 p-3"><div className="mb-3 h-2 w-20 rounded bg-slate-200"/><div className="flex h-20 items-end gap-2">{[35, 60, 45, 80, 55, 95, 68, 84].map((height, index) => <div key={index} className="flex-1 rounded-t-md bg-gradient-to-t from-blue-600 to-cyan-400" style={{ height: `${height}%` }}/>)}</div></div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-950 px-4 py-3 text-white"><span className="text-xs font-medium">Everything in one place</span><span className="text-xs text-blue-300">Ready to grow ↗</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="site-container py-20 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-blue-600">THE FOUNDATION</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">A simple structure. A stronger experience.</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">Good websites make the important things feel effortless. This starter gives every page a consistent frame and a clear path through your content.</p>
          </div>
        </section>

        <section id="services" className="bg-slate-100/70 py-20 sm:py-24">
          <div className="site-container">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><p className="text-xs font-bold tracking-[0.2em] text-blue-600">WHAT YOU GET</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Made for the modern web.</h2></div>
              <p className="max-w-md text-sm leading-6 text-slate-600">Every section is responsive, accessible, and ready for you to customize with your own content.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {features.map((feature) => (
                <article key={feature.number} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/70">
                  <div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-xl text-blue-600">{feature.icon}</span><span className="text-xs font-semibold tracking-widest text-slate-300">{feature.number}</span></div>
                  <h3 className="mt-6 text-lg font-bold text-slate-900">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site-container py-20 sm:py-24">
          <div className="overflow-hidden rounded-3xl bg-blue-600 px-7 py-12 text-center text-white sm:px-12 sm:py-16">
            <p className="text-xs font-bold tracking-[0.2em] text-blue-100">YOUR NEXT STEP</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">Ready to make this website yours?</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">Replace the sample text, add your pages, and connect your own links to turn this starter into your website.</p>
            <a href="#contact" className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50">Get in touch ↗</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App
