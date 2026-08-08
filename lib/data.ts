export type Project = {
  index: string;
  name: string;
  category: string;
  year: string;
  description: string;
  stack: string[];
  hue: number;
  hue2: number;
  result: string;
};

export const projects: Project[] = [
  {
    index: "01",
    name: "Elpatron Hub",
    category: "E-commerce",
    year: "2024",
    description:
      "A high-velocity electronics marketplace — 40k+ SKUs, custom checkout, real-time inventory and a storefront tuned for conversion.",
    stack: ["Next.js", "Stripe", "PostgreSQL", "Redis"],
    hue: 199,
    hue2: 240,
    result: "+200% sales in 6 months",
  },
  {
    index: "02",
    name: "PayNest",
    category: "Fintech",
    year: "2025",
    description:
      "Cross-border payment rails and virtual wallets for African SMEs — instant settlement, multi-currency ledgers, bank-grade security.",
    stack: ["Node.js", "PostgreSQL", "Paystack", "Kafka"],
    hue: 152,
    hue2: 199,
    result: "₦2.4B processed monthly",
  },
  {
    index: "03",
    name: "PredictAI",
    category: "Machine Learning",
    year: "2024",
    description:
      "An end-to-end ML pipeline for predictive analytics in finance — feature store, automated retraining and live model monitoring.",
    stack: ["Python", "Airflow", "SageMaker", "dbt"],
    hue: 265,
    hue2: 320,
    result: "94% forecast accuracy",
  },
  {
    index: "04",
    name: "EcoSmart Home",
    category: "IoT Platform",
    year: "2023",
    description:
      "Smart-home orchestration with custom device plugins, real-time telemetry and an app your grandmother could use.",
    stack: ["React Native", "MQTT", "AWS IoT", "GraphQL"],
    hue: 88,
    hue2: 160,
    result: "60k devices connected",
  },
  {
    index: "05",
    name: "MediFlow",
    category: "HealthTech",
    year: "2025",
    description:
      "A clinic operating system — scheduling, electronic records and billing unified into one calm, fast interface for care teams.",
    stack: ["Next.js", "tRPC", "PostgreSQL", "Azure"],
    hue: 8,
    hue2: 40,
    result: "31 clinics onboarded",
  },
  {
    index: "06",
    name: "HaulHub",
    category: "Logistics",
    year: "2024",
    description:
      "Fleet and freight intelligence — live GPS tracking, route optimisation and ETAs accurate enough to plan a business around.",
    stack: ["Flutter", "Go", "Google Maps", "TimescaleDB"],
    hue: 32,
    hue2: 199,
    result: "-28% fuel cost per route",
  },
];

export type Service = {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    index: "01",
    title: "Commerce Engineering",
    description:
      "Storefronts built to sell. Shopify, WordPress or fully custom — engineered for speed, conversion and scale from day one.",
    deliverables: ["Custom storefronts", "Headless commerce", "Checkout & payments", "Inventory systems"],
  },
  {
    index: "02",
    title: "API & Platform Integration",
    description:
      "We make systems talk. Seamless API adaptations and custom plugin development that extend what your product can do.",
    deliverables: ["REST & GraphQL APIs", "Third-party integrations", "Custom plugins", "Webhooks & events"],
  },
  {
    index: "03",
    title: "Cloud Architecture",
    description:
      "Modernise without the migraine. Cloud integration and upgrades across AWS, Azure and Oracle — resilient, observable, cost-sane.",
    deliverables: ["Cloud migration", "Infrastructure as code", "CI/CD pipelines", "Cost optimisation"],
  },
  {
    index: "04",
    title: "Machine Learning Systems",
    description:
      "From raw data to running models. End-to-end ML pipelines — preprocessing, training, deployment and monitoring in production.",
    deliverables: ["ML pipelines", "Model deployment", "MLOps & monitoring", "LLM integration"],
  },
  {
    index: "05",
    title: "Data & Analytics",
    description:
      "Decisions, not dashboards for their own sake. We extract the insight buried in your data and put it where you'll act on it.",
    deliverables: ["Data warehousing", "BI dashboards", "Predictive analytics", "Reporting automation"],
  },
  {
    index: "06",
    title: "Interface Design & Motion",
    description:
      "The layer your customers actually touch. Interfaces with taste, motion with intent — like the site you're on right now.",
    deliverables: ["UI/UX design", "Design systems", "Motion & interaction", "Frontend engineering"],
  },
];

export const stats = [
  { value: 40, suffix: "+", label: "Products shipped" },
  { value: 7, suffix: "", label: "Years of craft" },
  { value: 92, suffix: "%", label: "Client retention" },
  { value: 9, suffix: "", label: "Countries served" },
];

export const process = [
  {
    index: "01",
    title: "Discover",
    description: "We interrogate the problem before touching a keyboard. Goals, users, constraints — mapped in week one.",
  },
  {
    index: "02",
    title: "Design",
    description: "Interface, architecture and data model designed together, so nothing beautiful is unbuildable.",
  },
  {
    index: "03",
    title: "Build",
    description: "Short cycles, working software every week. You watch the product grow, not a slide deck.",
  },
  {
    index: "04",
    title: "Ship",
    description: "Launch is a checklist, not a leap of faith. Monitoring, rollback and zero-downtime deploys as standard.",
  },
  {
    index: "05",
    title: "Scale",
    description: "We stay on. Performance, new features and hard-won uptime — most clients keep us for years.",
  },
];

export const team = [
  {
    name: "Michael Adawaren",
    role: "ML Engineer",
    skills: "Python · Pipelines · APIs",
    image: "/developer0.jpg",
  },
  {
    name: "Shem Itoya",
    role: "Frontend Engineer",
    skills: "React · Next.js · Motion",
    image: "/developer1.jpg",
  },
  {
    name: "Jeffrey Omamoke",
    role: "Backend Engineer",
    skills: "Node.js · Express · MongoDB",
    image: "/developer2.jpg",
  },
  {
    name: "Lesley Ayemi",
    role: "Full-stack Engineer",
    skills: "Python · Django · PostgreSQL",
    image: "/developer3.jpg",
  },
  {
    name: "Victory Akaogor",
    role: "Project Management",
    skills: "Strategy · Delivery · Operations",
    image: "/pm.jpg",
  },
  {
    name: "Omuah Onoriode",
    role: "Frontend Engineer",
    skills: "React · Bootstrap · Tailwind",
    image: "/developer8.jpg",
  },
];

export const testimonials = [
  {
    name: "Rohit Patel",
    company: "TechCorp",
    comment:
      "Dinstack transformed our online presence. Their e-commerce work helped us increase sales by 200%.",
    image: "/customer1.jpg",
  },
  {
    name: "Anitha Ryan",
    company: "FitLife",
    comment:
      "The team delivered a fitness platform that exceeded every expectation. Their cloud work is top-notch.",
    image: "/customer2.jpg",
  },
  {
    name: "Matthew Dover",
    company: "GreenTech",
    comment:
      "Their custom plugin development for our IoT platform was crucial in making our product stand out.",
    image: "/customer4.jpg",
  },
];

export const capabilities = [
  "E-Commerce",
  "Fintech",
  "AI / ML",
  "IoT",
  "Cloud",
  "Data",
  "Mobile",
  "Design",
];

export const contact = {
  email: "info@dinstack.com.ng",
  phone: "+1 (123) 456-7890",
  address: "160 Off Aworenshoki Expressway, Iduma Street, Ikeja, Lagos",
  whatsapp: "https://wa.me/message/PRNTIYGBIOHLA1",
};
