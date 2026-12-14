import {
  Boxes,
  Building2,
  Cloud,
  Hospital,
  Hotel,
  LifeBuoy,
  MonitorSmartphone,
  Palette,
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
  siBootstrap,
  siCloudflare,
  siCodeigniter,
  siDocker,
  siFigma,
  siFirebase,
  siFlutter,
  siGit,
  siInertia,
  siJavascript,
  siKotlin,
  siLaravel,
  siLinux,
  siLivewire,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siReact,
  siRedis,
  siRust,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";

export type Accent = "red" | "purple" | "green";

export const accent: Record<Accent, { text: string; bg: string; dot: string }> = {
  red: { text: "text-brand-red", bg: "bg-brand-red/10", dot: "bg-brand-red" },
  purple: { text: "text-brand-purple", bg: "bg-brand-purple/10", dot: "bg-brand-purple" },
  green: { text: "text-brand-green", bg: "bg-brand-green/10", dot: "bg-brand-green" },
};

/** Cycle red → purple → green by index. */
export const accentAt = (i: number) => accent[(["red", "purple", "green"] as const)[i % 3]];

export type Service = { title: string; text: string; icon: LucideIcon; points: string[] };

export const services: Service[] = [
  {
    title: "Custom Web Applications",
    text: "Tailor-made web platforms built around your workflow — dashboards, portals and SaaS products.",
    icon: MonitorSmartphone,
    points: ["Admin dashboards & portals", "SaaS & multi-tenant apps", "Role-based access & reports", "Responsive on every device"],
  },
  {
    title: "Mobile App Development",
    text: "Fast, polished iOS and Android apps, designed, built and published by one team.",
    icon: Smartphone,
    points: ["iOS & Android with Flutter", "Push notifications & offline mode", "Play Store & App Store launch", "Connected to your web system"],
  },
  {
    title: "UI / UX Design",
    text: "Clean, intuitive interfaces designed around real users and real business goals.",
    icon: Palette,
    points: ["User research & flows", "Wireframes & prototypes", "Modern visual design", "Design systems"],
  },
  {
    title: "API & Integrations",
    text: "Connect your software with payment gateways, SMS, couriers and third-party services.",
    icon: Plug,
    points: ["REST APIs", "Payment gateway integration", "SMS & email notifications", "Third-party service integration"],
  },
  {
    title: "Cloud & Deployment",
    text: "Secure, scalable hosting, databases and deployments that keep your app running fast.",
    icon: Cloud,
    points: ["Server setup & hosting", "Domain, SSL & email", "Automated backups", "Performance & security"],
  },
  {
    title: "Maintenance & Support",
    text: "Updates, monitoring and continuous improvements long after your launch day.",
    icon: LifeBuoy,
    points: ["Bug fixes & updates", "New features on demand", "Monitoring & uptime", "Friendly, fast support"],
  },
];

export type Software = { title: string; text: string; icon: LucideIcon; features: string[] };

export const software: Software[] = [
  {
    title: "Inventory Management",
    text: "Track stock, purchases, suppliers and warehouses in real time.",
    icon: Boxes,
    features: ["Multi-warehouse stock", "Purchase & supplier management", "Low-stock alerts", "Stock movement reports"],
  },
  {
    title: "E-commerce",
    text: "Online store with cart, payments, orders and delivery tracking.",
    icon: ShoppingCart,
    features: ["Product & category management", "Online payment gateways", "Order & delivery tracking", "Coupons & offers"],
  },
  {
    title: "ERP Software",
    text: "Accounts, HR, payroll, sales and purchase — all in one system.",
    icon: Building2,
    features: ["Accounts & finance", "HR, attendance & payroll", "Sales & purchase", "Branch-wise reporting"],
  },
  {
    title: "Hospital Management",
    text: "Patients, appointments, doctors, billing, lab and pharmacy.",
    icon: Hospital,
    features: ["Patient registration & records", "Doctor appointments", "Lab tests & reports", "IPD / OPD billing"],
  },
  {
    title: "Pharmacy Management",
    text: "Medicine stock, expiry alerts, sales and supplier dues.",
    icon: Pill,
    features: ["Medicine stock & batches", "Expiry date alerts", "Fast sales & invoices", "Supplier dues & returns"],
  },
  {
    title: "POS Software",
    text: "Fast billing with barcode, receipts, discounts and daily reports.",
    icon: ScanBarcode,
    features: ["Barcode scanning", "Receipt printing", "Discounts & VAT", "Daily sales & profit reports"],
  },
  {
    title: "Hotel Management",
    text: "Room booking, check-in/out, restaurant and guest billing.",
    icon: Hotel,
    features: ["Room booking & availability", "Check-in / check-out", "Restaurant & room service", "Guest invoices"],
  },
  {
    title: "Courier Management",
    text: "Parcel booking, rider assignment, tracking and COD settlement.",
    icon: Truck,
    features: ["Parcel booking & labels", "Rider assignment", "Live parcel tracking", "COD & merchant settlement"],
  },
];

export const techGroups = ["Frontend", "Backend", "Mobile", "Cloud & Tools"] as const;

export type Technology = {
  name: string;
  icon: Pick<SimpleIcon, "path" | "hex">;
  text: string;
  group: (typeof techGroups)[number];
  /** Also shown in the compact grid on the home page. */
  featured?: boolean;
};

/** Amazon EC2 logo, from simple-icons 13; newer versions no longer include AWS logos. */
const amazonEc2: Technology["icon"] = {
  hex: "FF9900",
  path: "M6.429 17.571h10.714V6.857H6.429v10.714ZM18 6.857h1.714v.857H18V9.43h1.714v.857H18v1.285h1.714v.858H18v1.714h1.714V15H18v1.714h1.714v.857H18v.059a.8.8 0 0 1-.799.799h-.058v1.714h-.857v-1.714H14.57v1.714h-.857v-1.714H12.43v1.714h-.858v-1.714H9.857v1.714H9v-1.714H7.286v1.714h-.857v-1.714H6.37a.8.8 0 0 1-.799-.8v-.058H4.286v-.857H5.57V15H4.286v-.857H5.57v-1.714H4.286v-.858H5.57v-1.285H4.286v-.857H5.57V7.714H4.286v-.857H5.57V6.8a.8.8 0 0 1 .8-.799h.058V4.286h.857V6H9V4.286h.857V6h1.714V4.286h.858V6h1.285V4.286h.857V6h1.715V4.286h.857V6h.058a.8.8 0 0 1 .799.799v.058ZM12.429 23.09a.054.054 0 0 1-.054.053H.91a.053.053 0 0 1-.053-.053V11.625c0-.03.024-.054.053-.054h2.52v-.857H.91a.911.911 0 0 0-.91.91V23.09c0 .502.408.91.91.91h11.465a.91.91 0 0 0 .91-.91V21h-.856ZM24 .91v11.465a.91.91 0 0 1-.91.91h-2.52v-.856h2.519a.054.054 0 0 0 .053-.054V.91a.053.053 0 0 0-.053-.053H11.625a.053.053 0 0 0-.054.053v2.52h-.857V.91c0-.502.409-.91.91-.91H23.09a.91.91 0 0 1 .91.91Z",
};

export const technologies: Technology[] = [
  { name: "React", icon: siReact, group: "Frontend", featured: true, text: "Fast, interactive user interfaces built from reusable components." },
  { name: "Next.js", icon: siNextdotjs, group: "Frontend", featured: true, text: "SEO-friendly, high-performance websites and web applications." },
  { name: "Inertia.js", icon: siInertia, group: "Frontend", featured: true, text: "Modern single-page apps powered directly by Laravel." },
  { name: "Alpine.js", icon: siAlpinedotjs, group: "Frontend", featured: true, text: "Lightweight interactivity for fast, simple pages." },
  { name: "Tailwind CSS", icon: siTailwindcss, group: "Frontend", featured: true, text: "Clean, consistent and fully responsive designs." },
  { name: "TypeScript", icon: siTypescript, group: "Frontend", text: "Type-safe code with fewer bugs and easier maintenance." },
  { name: "JavaScript", icon: siJavascript, group: "Frontend", text: "Smooth, interactive behaviour in every modern browser." },
  { name: "Vue.js", icon: siVuedotjs, group: "Frontend", text: "Flexible, lightweight interfaces for dashboards and portals." },
  { name: "Bootstrap", icon: siBootstrap, group: "Frontend", text: "Responsive layouts built quickly with proven components." },
  { name: "Laravel", icon: siLaravel, group: "Backend", featured: true, text: "Secure, robust backends, APIs and business logic." },
  { name: "PHP", icon: siPhp, group: "Backend", featured: true, text: "Dependable server-side code that runs on almost any hosting." },
  { name: "CodeIgniter", icon: siCodeigniter, group: "Backend", featured: true, text: "Lightweight PHP framework for fast, compact web applications." },
  { name: "Rust", icon: siRust, group: "Backend", featured: true, text: "High-speed, memory-safe services for demanding workloads." },
  { name: "MySQL", icon: siMysql, group: "Backend", featured: true, text: "Reliable relational database for your business data." },
  { name: "Node.js", icon: siNodedotjs, group: "Backend", text: "Fast APIs and real-time features such as chat and live updates." },
  { name: "Livewire", icon: siLivewire, group: "Backend", text: "Dynamic Laravel pages without a separate frontend app." },
  { name: "PostgreSQL", icon: siPostgresql, group: "Backend", text: "Powerful database for complex data and reporting." },
  { name: "Redis", icon: siRedis, group: "Backend", text: "Caching and background queues that keep systems quick." },
  { name: "Flutter", icon: siFlutter, group: "Mobile", featured: true, text: "Beautiful iOS and Android apps from a single codebase." },
  { name: "Kotlin", icon: siKotlin, group: "Mobile", featured: true, text: "Native Android apps with smooth, reliable performance." },
  { name: "Firebase", icon: siFirebase, group: "Mobile", text: "Push notifications, sign-in and live data for mobile apps." },
  { name: "AWS EC2", icon: amazonEc2, group: "Cloud & Tools", text: "Scalable cloud servers that grow with your traffic." },
  { name: "Docker", icon: siDocker, group: "Cloud & Tools", text: "Consistent environments from development to production." },
  { name: "NGINX", icon: siNginx, group: "Cloud & Tools", text: "Fast, secure web server for high-traffic sites." },
  { name: "Linux", icon: siLinux, group: "Cloud & Tools", text: "Stable, secure servers for hosting your software." },
  { name: "Git", icon: siGit, group: "Cloud & Tools", text: "Every change tracked, reviewed and easy to roll back." },
  { name: "Cloudflare", icon: siCloudflare, group: "Cloud & Tools", text: "CDN, SSL and protection that keep your site fast and safe." },
  { name: "Figma", icon: siFigma, group: "Cloud & Tools", text: "Clickable designs you can review before we build." },
];

export const steps = [
  {
    n: "01",
    title: "Discover",
    text: "We learn your goals, users and requirements, then define scope and timeline.",
    deliverables: ["Requirement analysis", "Project scope & timeline", "Cost estimate"],
  },
  {
    n: "02",
    title: "Design",
    text: "Wireframes and visual designs you can review before any code is written.",
    deliverables: ["User flows & wireframes", "UI design", "Your feedback & approval"],
  },
  {
    n: "03",
    title: "Develop",
    text: "Built in short iterations with regular demos, so you always see progress.",
    deliverables: ["Iterative development", "Regular demos", "Testing & quality checks"],
  },
  {
    n: "04",
    title: "Launch & Support",
    text: "We deploy, publish and keep improving your product after go-live.",
    deliverables: ["Deployment & store publishing", "Training & handover", "Ongoing support"],
  },
];

export const reasons = [
  { title: "Built for your business", text: "Every solution is shaped around how you actually work." },
  { title: "Transparent communication", text: "Clear estimates, regular updates and a single point of contact." },
  { title: "Modern technology", text: "Proven, up-to-date stacks that are fast, secure and easy to scale." },
  { title: "Long-term partner", text: "We stay with you after launch with support and improvements." },
];

export type Client = { name: string; src: string; width: number; height: number; dark?: boolean };

/** Client logos (public/images/clients). `dark` puts a logo with white text on a dark tile. */
export const clients: Client[] = [
  { name: "Seba Help Line BD", src: "/images/clients/seba-helpline-bd.png", width: 1200, height: 120 },
  { name: "eRajjo", src: "/images/clients/erajjo.png", width: 1200, height: 360 },
  { name: "Illiteracy and Poverty Alleviation Assistance Organization (IPAO)", src: "/images/clients/ipao.png", width: 600, height: 600 },
  { name: "Merged", src: "/images/clients/merged.png", width: 352, height: 114, dark: true },
  { name: "Global Trade Solutions", src: "/images/clients/gts.png", width: 358, height: 187 },
  { name: "Universe Style", src: "/images/clients/universe-style.png", width: 609, height: 215 },
  { name: "Client", src: "/images/clients/client-7.png", width: 149, height: 120 },
];
