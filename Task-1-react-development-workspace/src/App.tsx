import { useState } from 'react'

const requirements = [
  'Initialize a React + Vite + TypeScript project',
  'Install and configure Tailwind CSS',
  'Set up basic theme color variables in CSS',
  'Remove default boilerplate files',
]

function App() {
  const [completed, setCompleted] = useState<boolean[]>([false, false, false, false])
  const doneCount = completed.filter(Boolean).length

  function toggleRequirement(index: number) {
    setCompleted((current) =>
      current.map((value, i) => (i === index ? !value : value)),
    )
  }

  return (
    <main className="min-h-screen px-5 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <header className="mb-9">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-slate-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            DEVELOPMENT WORKSPACE
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Project setup
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            A simple overview of the workspace objective and the steps needed to get started.
          </p>
        </header>

        <section className="mb-5 rounded-2xl border border-blue-200 bg-blue-50/70 p-5 shadow-sm sm:p-6" aria-labelledby="objective-title">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-blue-700">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-blue-100 text-blue-700">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" />
              </svg>
            </span>
            OBJECTIVE
          </div>
          <h2 id="objective-title" className="text-lg font-semibold text-slate-900">
            Set up the React development workspace.
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Prepare a clean, modern foundation for building and developing the application.
          </p>
        </section>

        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 shadow-sm sm:p-6" aria-labelledby="requirements-title">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-700">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-amber-100 text-amber-700">
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
                  <path d="M5 8.5h14M7 5.5h10M7 11.5h10M9 15.5h6M12 19v-3.5" />
                  <path d="M4.5 5.5h15v10h-15z" />
                </svg>
              </span>
              REQUIREMENTS
            </div>
            <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-amber-800">
              {doneCount} / {requirements.length} completed
            </span>
          </div>

          <h2 id="requirements-title" className="mb-4 text-lg font-semibold text-slate-900">
            Workspace checklist
          </h2>
          <div className="mb-5 h-2 overflow-hidden rounded-full bg-amber-100">
            <div
              className="h-full rounded-full bg-amber-500 transition-all duration-300"
              style={{ width: `${(doneCount / requirements.length) * 100}%` }}
            />
          </div>

          <ul className="space-y-3">
            {requirements.map((item, index) => (
              <li key={item}>
                <label className={`flex cursor-pointer items-start gap-3 rounded-xl border border-transparent p-2.5 transition hover:border-amber-200 hover:bg-white/70 ${completed[index] ? 'text-slate-400' : 'text-slate-700'}`}>
                  <input
                    type="checkbox"
                    checked={completed[index]}
                    onChange={() => toggleRequirement(index)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-amber-600"
                  />
                  <span className={`text-sm leading-6 ${completed[index] ? 'line-through' : ''}`}>
                    {item}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400 sm:flex-row">
          <span>React · Vite · TypeScript · Tailwind CSS</span>
          <span>Workspace starter</span>
        </footer>
      </div>
    </main>
  )
}

export default App
