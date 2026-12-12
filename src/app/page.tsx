import {
  ArrowRight,
  Boxes,
  Building2,
  Check,
  Cloud,
  CodeXml,
  Hospital,
  Hotel,
  LifeBuoy,
  MonitorSmartphone,
  Palette,
  Phone,
  Pill,
  Plug,
  ScanBarcode,
  ShoppingCart,
  Smartphone,
  Truck,
  type LucideIcon,
} from "lucide-react";
import {
  siAlpinedotjs,
  siFlutter,
  siInertia,
  siLaravel,
  siMysql,
  siNextdotjs,
  siReact,
  siTailwindcss,
} from "simple-icons";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HeroSlider } from "@/components/hero-slider";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

type Accent = "red" | "purple" | "green";

const accent: Record<Accent, { text: string; bg: string; dot: string; hoverBorder: string }> = {
  red: { text: "text-brand-red", bg: "bg-brand-red/10", dot: "bg-brand-red", hoverBorder: "hover:border-brand-red/40" },
  purple: { text: "text-brand-purple", bg: "bg-brand-purple/10", dot: "bg-brand-purple", hoverBorder: "hover:border-brand-purple/40" },
  green: { text: "text-brand-green", bg: "bg-brand-green/10", dot: "bg-brand-green", hoverBorder: "hover:border-brand-green/40" },
};
const cycle: Accent[] = ["red", "purple", "green"];

const services: { title: string; text: string; icon: LucideIcon; points: string[] }[] = [
  {
    title: "Custom Web Applications",
    text: "Tailor-made web platforms built around your workflow — dashboards, portals and SaaS products.",
    icon: MonitorSmartphone,
    points: ["Admin dashboards & portals", "SaaS & multi-tenant apps"],
  },
  {
    title: "Mobile App Development",
    text: "Fast, polished iOS and Android apps, designed, built and published by one team.",
    icon: Smartphone,
    points: ["iOS & Android with Flutter", "Play Store & App Store launch"],
  },
  {
    title: "UI / UX Design",
    text: "Clean, intuitive interfaces designed around real users and real business goals.",
    icon: Palette,
    points: ["Wireframes & prototypes", "Design systems"],
  },
  {
    title: "API & Integrations",
    text: "Connect your software with payment gateways, SMS, couriers and third-party services.",
    icon: Plug,
    points: ["REST APIs", "Payment & SMS gateways"],
  },
  {
    title: "Cloud & Deployment",
    text: "Secure, scalable hosting, databases and deployments that keep your app running fast.",
    icon: Cloud,
    points: ["Server setup & hosting", "Backups & security"],
  },
  {
    title: "Maintenance & Support",
    text: "Updates, monitoring and continuous improvements long after your launch day.",
    icon: LifeBuoy,
    points: ["Bug fixes & updates", "New features on demand"],
  },
];

const software: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Inventory Management", text: "Track stock, purchases, suppliers and warehouses in real time.", icon: Boxes },
  { title: "E-commerce", text: "Online store with cart, payments, orders and delivery tracking.", icon: ShoppingCart },
  { title: "ERP Software", text: "Accounts, HR, payroll, sales and purchase — all in one system.", icon: Building2 },
  { title: "Hospital Management", text: "Patients, appointments, doctors, billing, lab and pharmacy.", icon: Hospital },
  { title: "Pharmacy Management", text: "Medicine stock, expiry alerts, sales and supplier dues.", icon: Pill },
  { title: "POS Software", text: "Fast billing with barcode, receipts, discounts and daily reports.", icon: ScanBarcode },
  { title: "Hotel Management", text: "Room booking, check-in/out, restaurant and guest billing.", icon: Hotel },
  { title: "Courier Management", text: "Parcel booking, rider assignment, tracking and COD settlement.", icon: Truck },
];

const technologies = [
  { name: "React", icon: siReact },
  { name: "Next.js", icon: siNextdotjs },
  { name: "Laravel", icon: siLaravel },
  { name: "Inertia.js", icon: siInertia },
  { name: "Alpine.js", icon: siAlpinedotjs },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "MySQL", icon: siMysql },
  { name: "Flutter", icon: siFlutter },
];

const steps = [
  { n: "01", title: "Discover", text: "We learn your goals, users and requirements, then define scope and timeline." },
  { n: "02", title: "Design", text: "Wireframes and visual designs you can review before any code is written." },
  { n: "03", title: "Develop", text: "Built in short iterations with regular demos, so you always see progress." },
  { n: "04", title: "Launch & Support", text: "We deploy, publish and keep improving your product after go-live." },
];

const reasons = [
  { title: "Built for your business", text: "Every solution is shaped around how you actually work." },
  { title: "Transparent communication", text: "Clear estimates, regular updates and a single point of contact." },
  { title: "Modern technology", text: "Proven, up-to-date stacks that are fast, secure and easy to scale." },
  { title: "Long-term partner", text: "We stay with you after launch with support and improvements." },
];

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-brand-purple">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted">{text}</p>}
    </Reveal>
  );
}

const card =
  "group h-full rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-foreground/5";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="flex-1">
        {/* ---------- Hero ---------- */}
        <section className="relative overflow-hidden">
          <div className="grid-bg absolute inset-0 -z-10" aria-hidden />
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 pt-16 pb-20 md:grid-cols-[1.05fr_1fr] md:pt-24 md:pb-28">
            <div>
              <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-green" />
                </span>
                Software development company
              </span>
              <h1 className="animate-fade-up mt-6 text-4xl font-semibold leading-[1.1] tracking-tight [animation-delay:100ms] sm:text-5xl lg:text-6xl">
                We build <span className="brand-gradient-text">web & mobile apps</span> that move your business forward.
              </h1>
              <p className="animate-fade-up mt-6 max-w-xl text-lg leading-8 text-muted [animation-delay:200ms]">
                Atika Soft designs and develops custom web applications, mobile apps and ready-to-use business
                software — reliable, scalable and made for the way you work.
              </p>
              <div className="animate-fade-up mt-10 flex flex-col gap-3 [animation-delay:300ms] sm:flex-row">
                <a
                  href="#contact"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-red px-6 font-medium text-white shadow-lg shadow-brand-red/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-red/90 hover:shadow-xl hover:shadow-brand-red/30"
                >
                  Start your project
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="#software"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-white px-6 font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-purple/40 hover:text-brand-purple"
                >
                  View our software
                </a>
              </div>
              <dl className="animate-fade-up mt-12 grid max-w-md grid-cols-3 gap-6 [animation-delay:400ms]">
                {[
                  ["Web", "Applications"],
                  ["Mobile", "iOS & Android"],
                  ["8+", "Ready software"],
                ].map(([k, v]) => (
                  <div key={v}>
                    <dt className="text-xl font-semibold tracking-tight">{k}</dt>
                    <dd className="mt-1 text-sm text-muted">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="animate-fade-up [animation-delay:250ms]">
              <HeroSlider />
            </div>
          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section id="services" className="scroll-mt-16 border-t border-line bg-surface py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Our services"
              title="Everything you need to build and grow"
              text="From the first idea to launch and beyond — one team for design, development and support."
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => {
                const a = accent[cycle[i % 3]];
                const Icon = s.icon;
                return (
                  <Reveal key={s.title} delay={(i % 3) * 100}>
                    <article className={`${card} ${a.hoverBorder} p-8`}>
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${a.bg} ${a.text} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
                      >
                        <Icon className="h-6 w-6" strokeWidth={1.8} />
                      </div>
                      <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.title}</h3>
                      <p className="mt-3 leading-7 text-muted">{s.text}</p>
                      <ul className="mt-5 space-y-2">
                        {s.points.map((p) => (
                          <li key={p} className="flex items-center gap-2 text-sm">
                            <Check className={`h-4 w-4 ${a.text}`} strokeWidth={2.5} />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- Software ---------- */}
        <section id="software" className="scroll-mt-16 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Our software"
              title="Ready-made software for your business"
              text="Proven solutions you can start using quickly — and customize to fit exactly how you work."
            />
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {software.map((s, i) => {
                const a = accent[cycle[i % 3]];
                const Icon = s.icon;
                return (
                  <Reveal key={s.title} delay={(i % 4) * 80}>
                    <article className={`${card} ${a.hoverBorder} relative flex flex-col overflow-hidden p-6`}>
                      <span
                        className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 ${a.dot} transition-transform duration-500 group-hover:scale-x-100`}
                        aria-hidden
                      />
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${a.bg} ${a.text} transition-all duration-300 group-hover:scale-110`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </div>
                      <h3 className="mt-5 font-semibold tracking-tight">{s.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-6 text-muted">{s.text}</p>
                      <a
                        href="#contact"
                        className={`mt-5 inline-flex items-center gap-1.5 text-sm font-medium ${a.text}`}
                      >
                        Request a demo
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- Technologies ---------- */}
        <section id="technologies" className="scroll-mt-16 border-t border-line bg-surface py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Technologies we use"
              title="Modern, proven tools"
              text="We build with reliable technologies that keep your product fast, secure and easy to maintain."
            />
            <ul className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {technologies.map((t, i) => (
                <Reveal as="li" key={t.name} delay={(i % 4) * 80}>
                  <div
                    style={{ "--brand": `#${t.icon.hex}` } as React.CSSProperties}
                    className={`${card} flex flex-col items-center justify-center gap-4 px-4 py-8 hover:border-[var(--brand)]/40`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-10 w-10 text-foreground/40 transition-all duration-300 group-hover:scale-110 group-hover:text-[var(--brand)]"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d={t.icon.path} />
                    </svg>
                    <span className="text-sm font-medium">{t.name}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Process ---------- */}
        <section id="process" className="scroll-mt-16 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading eyebrow="How we work" title="A clear, simple process" />
            <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.n} delay={i * 120} className="group">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${accent[cycle[i % 3]].dot} transition-transform duration-300 group-hover:scale-150`}
                    />
                    <span className="font-mono text-sm text-muted">{s.n}</span>
                    <span className="hidden h-px flex-1 bg-line md:block" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Why us ---------- */}
        <section id="why-us" className="scroll-mt-16 border-t border-line bg-surface py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
            <Reveal>
              <p className="text-sm font-medium uppercase tracking-widest text-brand-purple">Why Atika Soft</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Professional software, without the complexity.
              </h2>
              <p className="mt-4 text-lg text-muted">
                We keep things simple for you: honest advice, clean code and products that are easy to use and
                easy to grow.
              </p>
              <a
                href="#contact"
                className="group mt-8 inline-flex items-center gap-2 font-medium text-brand-red"
              >
                Talk to us about your project
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <Reveal key={r.title} delay={i * 100}>
                  <div className={`${card} p-6`}>
                    <span
                      className={`block h-1 w-8 rounded-full ${accent[cycle[i % 3]].dot} transition-all duration-300 group-hover:w-14`}
                    />
                    <h3 className="mt-5 font-semibold">{r.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{r.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="scroll-mt-16 py-24">
          <Reveal className="mx-auto max-w-6xl px-6">
            <div className="relative overflow-hidden rounded-3xl bg-foreground px-8 py-16 text-center text-white sm:px-16">
              <div className="brand-gradient absolute inset-x-0 top-0 h-1" aria-hidden />
              <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-brand-red/25 blur-3xl" aria-hidden />
              <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-brand-purple/30 blur-3xl" aria-hidden />
              <div className="relative">
                <CodeXml className="mx-auto h-8 w-8 text-brand-green" />
                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Have a project in mind?</h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
                  Tell us about your web application, mobile app or the software you need. We&apos;ll get back to
                  you with a clear plan and estimate.
                </p>
                <a
                  href={`tel:${site.phoneIntl}`}
                  className="group mt-10 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-lg font-semibold text-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-purple/40"
                >
                  <Phone className="h-5 w-5 text-brand-green transition-transform duration-300 group-hover:rotate-12" />
                  {site.phone}
                </a>
                <p className="mt-4 text-sm text-white/50">Call us — we&apos;re happy to talk about your project.</p>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
