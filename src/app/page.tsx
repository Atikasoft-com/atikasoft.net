import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";

const services = [
  {
    title: "Custom Web Applications",
    color: "red",
    description:
      "Tailor-made web platforms built around your workflow — from internal dashboards and ERPs to customer portals and SaaS products.",
    points: [
      "Business dashboards, ERP & CRM",
      "SaaS platforms & customer portals",
      "E-commerce & booking systems",
      "APIs & third-party integrations",
    ],
    icon: (
      <path d="M3 5h18v12H3zM8 21h8M12 17v4M7 9l2 2-2 2M12 13h4" />
    ),
  },
  {
    title: "Mobile Apps",
    color: "purple",
    description:
      "Fast, polished iOS and Android apps that your users enjoy — designed, built, launched and supported by one team.",
    points: [
      "iOS & Android (cross-platform)",
      "Native-feel UI & smooth performance",
      "Push notifications & offline mode",
      "App Store & Play Store launch",
    ],
    icon: <path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2" />,
  },
] as const;

const capabilities = [
  { title: "UI / UX Design", text: "Clean, intuitive interfaces designed around real users." },
  { title: "Backend & Cloud", text: "Secure, scalable servers, databases and deployments." },
  { title: "Maintenance & Support", text: "Updates, monitoring and improvements after launch." },
  { title: "Consulting", text: "Turn an idea into a clear, buildable product plan." },
];

const steps = [
  { n: "01", title: "Discover", text: "We learn your goals, users and requirements, then define scope and timeline." },
  { n: "02", title: "Design", text: "Wireframes and visual designs you can review before any code is written." },
  { n: "03", title: "Develop", text: "Built in short iterations with regular demos, so you always see progress." },
  { n: "04", title: "Launch & Support", text: "We deploy, publish and keep improving your product after go-live." },
];

const reasons = [
  { title: "Built for your business", text: "No templates. Every solution is designed around how you actually work." },
  { title: "Transparent communication", text: "Clear estimates, regular updates and a single point of contact." },
  { title: "Modern technology", text: "Proven, up-to-date stacks that are fast, secure and easy to scale." },
  { title: "Long-term partner", text: "We stay with you after launch with support and continuous improvement." },
];

const stack = ["React", "Next.js", "Node.js", "Laravel", "Flutter", "React Native", "PostgreSQL", "MySQL", "AWS", "Docker"];

const accent = {
  red: { text: "text-brand-red", bg: "bg-brand-red/10", dot: "bg-brand-red" },
  purple: { text: "text-brand-purple", bg: "bg-brand-purple/10", dot: "bg-brand-purple" },
  green: { text: "text-brand-green", bg: "bg-brand-green/10", dot: "bg-brand-green" },
};

const dots = [accent.red.dot, accent.purple.dot, accent.green.dot, accent.red.dot];

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-brand-purple">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted">{text}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="grid-bg absolute inset-0 -z-10" aria-hidden />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-20 pb-24 md:grid-cols-[1.2fr_1fr] md:pt-28">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                Software development company
              </span>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
                We build <span className="brand-gradient-text">web & mobile apps</span> that move your business forward.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                Atika Soft designs and develops custom web applications and mobile apps — reliable, scalable and
                made exactly for the way you work.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-brand-red px-6 font-medium text-white transition-colors hover:bg-brand-red/90"
                >
                  Start your project
                </a>
                <a
                  href="#services"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-white px-6 font-medium transition-colors hover:border-foreground/30"
                >
                  Explore services
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[16rem] md:max-w-sm">
              <div className="absolute inset-8 -z-10 rounded-full bg-brand-purple/15 blur-3xl" aria-hidden />
              <Image
                src="/logo.png"
                alt="Atika Soft logo"
                width={480}
                height={480}
                preload
                className="h-auto w-full"
              />
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-16 border-t border-line bg-surface py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="What we do"
              title="Two things, done exceptionally well"
              text="We focus on custom web applications and mobile apps, so every project gets deep expertise."
            />
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {services.map((s) => {
                const a = accent[s.color];
                return (
                  <article key={s.title} className="rounded-3xl border border-line bg-white p-8 sm:p-10">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${a.bg} ${a.text}`}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        {s.icon}
                      </svg>
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold tracking-tight">{s.title}</h3>
                    <p className="mt-3 leading-7 text-muted">{s.description}</p>
                    <ul className="mt-6 space-y-3">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-center gap-3 text-sm">
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${a.dot}`} />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((c) => (
                <div key={c.title} className="rounded-2xl border border-line bg-white p-6">
                  <h4 className="font-semibold">{c.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-muted">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="scroll-mt-16 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading eyebrow="How we work" title="A clear, simple process" />
            <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
              {steps.map((s, i) => (
                <li key={s.n} className="relative">
                  <div className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${dots[i]}`} />
                    <span className="font-mono text-sm text-muted">{s.n}</span>
                    <span className="hidden h-px flex-1 bg-line md:block" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why us */}
        <section id="why-us" className="scroll-mt-16 border-t border-line bg-surface py-24">
          <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-brand-purple">Why Atika Soft</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Professional software, without the complexity.
              </h2>
              <p className="mt-4 text-lg text-muted">
                We keep things simple for you: honest advice, clean code and products that are easy to use and
                easy to grow.
              </p>
              <div className="mt-10">
                <p className="text-sm font-medium text-muted">Technologies we use</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {stack.map((t) => (
                    <span key={t} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <div key={r.title} className="rounded-2xl border border-line bg-white p-6">
                  <span className={`block h-1 w-8 rounded-full ${dots[i]}`} />
                  <h3 className="mt-5 font-semibold">{r.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-16 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="relative overflow-hidden rounded-3xl bg-foreground px-8 py-16 text-center text-white sm:px-16">
              <div className="brand-gradient absolute inset-x-0 top-0 h-1" aria-hidden />
              <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-brand-red/25 blur-3xl" aria-hidden />
              <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-brand-purple/30 blur-3xl" aria-hidden />
              <div className="relative">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Have a project in mind?</h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
                  Tell us about your web application or mobile app idea. We&apos;ll get back to you with a clear plan
                  and estimate.
                </p>
                <a
                  href={`tel:${site.phoneIntl}`}
                  className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-lg font-semibold text-foreground transition-transform hover:scale-[1.02]"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-green" aria-hidden>
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {site.phone}
                </a>
                <p className="mt-4 text-sm text-white/50">Call us — we&apos;re happy to talk about your project.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
