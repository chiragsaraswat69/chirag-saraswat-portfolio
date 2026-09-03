import { createFileRoute } from "@tanstack/react-router";
import studentPhoto from "../assets/student-photo.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arjun Mehta — B.Tech Internship Portfolio" },
      {
        name: "description",
        content:
          "First-year B.Tech Computer Science student portfolio with skills, education, certificates, hobbies, and contact details. Open to internships.",
      },
      {
        property: "og:title",
        content: "Arjun Mehta — B.Tech Internship Portfolio",
      },
      {
        property: "og:description",
        content:
          "First-year B.Tech Computer Science student portfolio with skills, education, certificates, hobbies, and contact details. Open to internships.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Certificates", href: "#certs" },
  { label: "Hobbies", href: "#hobbies" },
  { label: "Contact", href: "#contact" },
];

const skills = [
  {
    category: "Core",
    items: ["C", "Python", "HTML", "CSS"],
  },
  {
    category: "Web",
    items: ["JavaScript", "React", "Git", "Figma"],
  },
  {
    category: "Learning",
    items: ["SQL", "Node.js", "TypeScript", "Docker"],
  },
];

const education = [
  {
    period: "2024 — Present",
    title: "B.Tech, Computer Science",
    school: "Sunrise Institute of Engineering · Year 1 · CGPA 8.6",
    color: "bg-molten",
  },
  {
    period: "2022 — 2024",
    title: "Higher Secondary (CBSE)",
    school: "Greenfield Senior Secondary · 92% · PCM + CS",
    color: "bg-spectra",
  },
  {
    period: "2022",
    title: "Secondary (Class 10)",
    school: "Greenfield Public School · 9.1 CGPA",
    color: "bg-ember",
  },
];

const certificates = [
  {
    title: "Python for Everybody",
    issuer: "Coursera · 2024",
    file: "/certificates/python-certificate.pdf",
  },
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp · 2024",
    file: "/certificates/web-design-certificate.pdf",
  },
  {
    title: "C Programming Basics",
    issuer: "NPTEL · 2024",
    file: "/certificates/c-programming-certificate.pdf",
  },
  {
    title: "Intro to UI Design",
    issuer: "Udemy · 2024",
    file: "/certificates/ui-design-certificate.pdf",
  },
];

const hobbies = [
  { label: "Sketching UI concepts", color: "bg-molten/15 text-[#e2c8ff] ring-molten/30" },
  { label: "Street photography", color: "bg-spectra/15 text-[#c4f6ff] ring-spectra/30" },
  { label: "Indie game music", color: "bg-ember/15 text-[#ffd0e0] ring-ember/30" },
  { label: "Sci-fi reading", color: "bg-molten/15 text-[#e2c8ff] ring-molten/30" },
  { label: "Chess puzzles", color: "bg-spectra/15 text-[#c4f6ff] ring-spectra/30" },
  { label: "Street food hunts", color: "bg-ember/15 text-[#ffd0e0] ring-ember/30" },
];

function Index() {
  return (
    <div className="min-h-screen bg-void font-body text-zinc-200">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/5 bg-void/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-zinc-100"
          >
            Arjun<span className="text-molten">.</span>
          </a>
          <div className="hidden gap-7 text-sm text-zinc-400 sm:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-transform hover:-translate-y-0.5 hover:text-zinc-100"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-zinc-200 ring-1 ring-white/15 transition-transform hover:-translate-y-0.5"
          >
            Open to intern
          </a>
        </div>
      </nav>

      {/* Hero / Home */}
      <header id="top" className="relative overflow-hidden">
        <div className="liquid left-[-6rem] top-[-4rem] size-[26rem] bg-molten" />
        <div className="liquid right-[-8rem] top-[10rem] size-[30rem] bg-spectra" />
        <div className="liquid bottom-[-10rem] left-[30%] size-[24rem] bg-ember" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-[1.1fr_0.9fr] md:py-32">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full glass-chip px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-zinc-300 ring-1 ring-white/10">
              <span className="size-1.5 rounded-full bg-spectra" />
              B.Tech · Year 1 · Seeking internship
            </div>
            <h1 className="max-w-[18ch] font-display text-5xl font-semibold leading-none tracking-tight text-balance sm:text-6xl lg:text-7xl text-zinc-100">
              Arjun Mehta, building <span className="shimmer">bright ideas</span> in code.
            </h1>
            <p className="mt-7 max-w-[46ch] text-base leading-relaxed text-pretty text-zinc-400 sm:text-lg">
              First-year computer science student who loves turning rough sketches into tidy, fast
              web things. Currently hunting for a summer internship where I can ship, learn, and
              grow.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-void-soft ring-1 ring-white transition-transform hover:-translate-y-0.5"
              >
                Let&apos;s talk
              </a>
              <a
                href="#certs"
                className="rounded-full px-6 py-3 text-sm font-medium text-zinc-200 ring-1 ring-white/15 transition-transform hover:-translate-y-0.5"
              >
                View certificates
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-molten/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] glass ring-1 ring-white/10">
              <img
                src={studentPhoto}
                alt="Arjun Mehta — B.Tech CSE student"
                width={1024}
                height={1280}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -left-4 bottom-8 rounded-2xl glass px-5 py-3 text-xs ring-1 ring-white/10">
              <p className="font-medium text-zinc-100">Open to remote</p>
              <p className="text-zinc-500">Pune, IN</p>
            </div>
          </div>
        </div>
      </header>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-molten">About</p>
            <h2 className="mt-3 max-w-[16ch] font-display text-3xl font-semibold leading-tight tracking-tight text-balance text-zinc-100 sm:text-4xl">
              A curious mind, organized like a fresh notebook.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-pretty text-zinc-400 sm:text-lg">
            <p>
              Hi! I&apos;m Arjun, a B.Tech freshman at a mid-sized engineering college. I spend my
              evenings sketching UI ideas, my mornings reading docs, and my weekends building small
              tools that I&apos;m a little proud of.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-2xl glass-chip p-4 ring-1 ring-white/10">
                <p className="font-display text-2xl font-semibold text-zinc-100">8.6</p>
                <p className="mt-1 text-xs text-zinc-500">CGPA · 1st year</p>
              </div>
              <div className="rounded-2xl glass-chip p-4 ring-1 ring-white/10">
                <p className="font-display text-2xl font-semibold text-zinc-100">12</p>
                <p className="mt-1 text-xs text-zinc-500">Mini projects</p>
              </div>
              <div className="rounded-2xl glass-chip p-4 ring-1 ring-white/10">
                <p className="font-display text-2xl font-semibold text-zinc-100">6</p>
                <p className="mt-1 text-xs text-zinc-500">Certifications</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-spectra">Skills</p>
        <h2 className="mt-3 max-w-[20ch] font-display text-3xl font-semibold leading-tight tracking-tight text-balance text-zinc-100 sm:text-4xl">
          Tools I reach for, and things I&apos;m leveling up.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-3xl glass p-6 ring-1 ring-white/10 transition-transform hover:-translate-y-1"
            >
              <p className="text-sm font-medium text-zinc-300">{group.category}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full glass-chip px-3 py-1 text-xs text-zinc-300 ring-1 ring-white/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-ember">Education</p>
        <h2 className="mt-3 max-w-[20ch] font-display text-3xl font-semibold leading-tight tracking-tight text-balance text-zinc-100 sm:text-4xl">
          Where I&apos;ve been so far.
        </h2>
        <ol className="mt-10 space-y-4 border-l border-white/10 pl-6">
          {education.map((item) => (
            <li key={item.title} className="relative">
              <span
                className={`absolute -left-[1.6rem] top-1.5 size-3 rounded-full ${item.color} ring-4 ring-void`}
              />
              <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">{item.period}</p>
              <p className="mt-1 font-display text-lg font-semibold text-zinc-100">{item.title}</p>
              <p className="text-sm text-zinc-400">{item.school}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Certificates */}
      <section id="certs" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-molten">
          Certificates & Courses
        </p>
        <h2 className="mt-3 max-w-[22ch] font-display text-3xl font-semibold leading-tight tracking-tight text-balance text-zinc-100 sm:text-4xl">
          Proof of work, ready to download.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {certificates.map((cert) => (
            <div
              key={cert.title}
              className="flex items-center justify-between gap-4 rounded-3xl glass p-6 ring-1 ring-white/10 transition-transform hover:-translate-y-1"
            >
              <div>
                <p className="font-display text-base font-semibold text-zinc-100">{cert.title}</p>
                <p className="mt-1 text-sm text-zinc-400">{cert.issuer}</p>
              </div>
              <a
                href={cert.file}
                download
                className="shrink-0 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-zinc-200 ring-1 ring-white/15 transition-transform hover:-translate-y-0.5"
              >
                PDF
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Hobbies */}
      <section id="hobbies" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-spectra">Hobbies</p>
        <h2 className="mt-3 max-w-[22ch] font-display text-3xl font-semibold leading-tight tracking-tight text-balance text-zinc-100 sm:text-4xl">
          Off the clock, off the keyboard.
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          {hobbies.map((hobby) => (
            <span
              key={hobby.label}
              className={`rounded-full px-5 py-2.5 text-sm font-medium ring-1 ${hobby.color}`}
            >
              {hobby.label}
            </span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
        <div className="relative overflow-hidden rounded-[2rem] glass p-8 ring-1 ring-white/10 sm:p-12">
          <div className="liquid right-[-6rem] top-[-6rem] size-[18rem] bg-molten" />
          <div className="relative grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-ember">Contact</p>
              <h2 className="mt-3 max-w-[14ch] font-display text-3xl font-semibold leading-tight tracking-tight text-balance text-zinc-100 sm:text-4xl">
                Let&apos;s build something together.
              </h2>
              <p className="mt-5 max-w-[40ch] text-base leading-relaxed text-pretty text-zinc-400">
                Have a role, a project, or just a question? Drop a line and I&apos;ll get back
                within a day or two.
              </p>
              <div className="mt-6 space-y-2 text-sm text-zinc-300">
                <p>arjun.mehta@campus.edu</p>
                <p>+91 90000 12345</p>
                <p>Pune, India</p>
              </div>
            </div>
            <form
              action="mailto:arjun.mehta@campus.edu"
              method="post"
              encType="text/plain"
              className="space-y-4"
            >
              <input
                type="text"
                name="name"
                placeholder="Your name"
                className="w-full rounded-2xl glass-chip px-4 py-3 text-sm text-zinc-100 ring-1 ring-white/10 outline-none placeholder:text-zinc-500"
              />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                className="w-full rounded-2xl glass-chip px-4 py-3 text-sm text-zinc-100 ring-1 ring-white/10 outline-none placeholder:text-zinc-500"
              />
              <textarea
                name="message"
                placeholder="Tell me about the opportunity"
                rows={4}
                className="w-full resize-none rounded-2xl glass-chip px-4 py-3 text-sm text-zinc-100 ring-1 ring-white/10 outline-none placeholder:text-zinc-500"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-white px-6 py-3 text-sm font-semibold text-void-soft ring-1 ring-white transition-transform hover:-translate-y-0.5"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-display font-semibold text-zinc-300">
            Arjun Mehta<span className="text-molten">.</span>
          </span>
          <p>Designed & built with a fresh notebook mindset · 2025</p>
        </div>
      </footer>
    </div>
  );
}
