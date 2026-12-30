const experiences = [
  {
    role: "AI Content Creator",
    company: "Freelance Projects",
    period: "2025 – Present",
    description:
      "Creating AI-powered videos, promotional content, UGC advertisements and engaging digital experiences.",
  },
  {
    role: "Video Editor & Creative Designer",
    company: "Independent Projects",
    period: "2024 – Present",
    description:
      "Producing short-form videos, social media content, visual storytelling and professional video edits.",
  },
  {
    role: "Computer Science Student",
    company: "Academic Education",
    period: "Present",
    description:
      "Developing programming knowledge, exploring modern technologies and building practical software projects.",
  },
];

const skills = [
  { name: "React & TypeScript", icon: "⚛️" },
  { name: "JavaScript", icon: "🟨" },
  { name: "HTML & CSS", icon: "🎨" },
  { name: "AI Content Creation", icon: "🤖" },
  { name: "Video Editing", icon: "🎬" },
  { name: "UI/UX Design", icon: "✨" },
  { name: "Python", icon: "🐍" },
  { name: "Git & GitHub", icon: "🔧" },
];

export default function App() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-16 text-slate-800">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12 text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            MY PORTFOLIO
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">
            About Me & Experience
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-500">
            A little introduction, my professional journey and the technologies I love working with.
          </p>
        </header>

        <section className="mb-12 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
          <div className="mb-6 flex items-center gap-3">
            <span className="text-3xl">👋</span>
            <h2 className="text-2xl font-bold">About Me</h2>
          </div>
          <p className="text-base leading-8 text-slate-600">
            I'm a passionate Computer Science student, AI content creator and video editor who loves combining technology with creativity. I enjoy building modern digital experiences, creating engaging videos and exploring innovative AI tools. My goal is to transform creative ideas into practical solutions through technology, design and continuous learning. I'm always excited to explore new opportunities, collaborate with creative people and build something meaningful.
          </p>
        </section>

        <section className="mb-12">
          <div className="mb-7">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              My Journey
            </p>
            <h2 className="mt-2 text-3xl font-bold">Experience & Education</h2>
          </div>

          <div className="relative space-y-5 border-l-2 border-blue-200 pl-7">
            {experiences.map((item) => (
              <article
                key={item.role}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="absolute -left-[36px] top-7 h-4 w-4 rounded-full border-4 border-blue-500 bg-white" />
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-lg font-bold">{item.role}</h3>
                    <p className="mt-1 font-medium text-blue-600">{item.company}</p>
                  </div>
                  <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {item.period}
                  </span>
                </div>
                <p className="mt-4 leading-7 text-slate-500">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-purple-600">
            What I Can Do
          </p>
          <h2 className="mt-2 text-3xl font-bold">Technical Skills</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-blue-50"
              >
                <span className="text-2xl">{skill.icon}</span>
                <span className="text-sm font-semibold">{skill.name}</span>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-12 text-center text-sm text-slate-400">
          © 2026 My Portfolio. Built with React & Tailwind CSS.
        </footer>
      </div>
    </main>
  );
}
