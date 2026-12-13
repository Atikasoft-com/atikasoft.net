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
  siCodeigniter,
  siFlutter,
  siInertia,
  siKotlin,
  siLaravel,
  siMysql,
  siNextdotjs,
  siPhp,
  siReact,
  siRust,
  siTailwindcss,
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

export type Technology = { name: string; icon: SimpleIcon; text: string; group: "Frontend" | "Backend" | "Mobile" };

export const technologies: Technology[] = [
  { name: "React", icon: siReact, group: "Frontend", text: "Fast, interactive user interfaces built from reusable components." },
  { name: "Next.js", icon: siNextdotjs, group: "Frontend", text: "SEO-friendly, high-performance websites and web applications." },
  { name: "Inertia.js", icon: siInertia, group: "Frontend", text: "Modern single-page apps powered directly by Laravel." },
  { name: "Alpine.js", icon: siAlpinedotjs, group: "Frontend", text: "Lightweight interactivity for fast, simple pages." },
  { name: "Tailwind CSS", icon: siTailwindcss, group: "Frontend", text: "Clean, consistent and fully responsive designs." },
  { name: "Laravel", icon: siLaravel, group: "Backend", text: "Secure, robust backends, APIs and business logic." },
  { name: "PHP", icon: siPhp, group: "Backend", text: "Dependable server-side code that runs on almost any hosting." },
  { name: "CodeIgniter", icon: siCodeigniter, group: "Backend", text: "Lightweight PHP framework for fast, compact web applications." },
  { name: "Rust", icon: siRust, group: "Backend", text: "High-speed, memory-safe services for demanding workloads." },
  { name: "MySQL", icon: siMysql, group: "Backend", text: "Reliable relational database for your business data." },
  { name: "Flutter", icon: siFlutter, group: "Mobile", text: "Beautiful iOS and Android apps from a single codebase." },
  { name: "Kotlin", icon: siKotlin, group: "Mobile", text: "Native Android apps with smooth, reliable performance." },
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
