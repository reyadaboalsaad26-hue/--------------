export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image?: string;
  link: string;
  featured?: boolean;
  gradient: string;
  border: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "معرض أعمالي على Fiverr",
    category: "خدمات برمجية",
    description:
      "أقدم خدماتي البرمجية والتصميمية باحترافية عالية على منصة Fiverr العالمية. تصفح أعمالي واحجز مشروعك الآن.",
    image: "/images/fiverr-icon.svg",
    link: "https://www.fiverr.com/s/qDmPbDZ",
    featured: true,
    gradient: "from-amber-500/20 via-amber-600/10 to-orange-600/20",
    border: "border-amber-500/30",
  },
  {
    id: 2,
    title: "Luxury E-Commerce",
    category: "Web App",
    description: "Premium shopping experience with seamless checkout flow.",
    image: "",
    link: "#",
    gradient: "from-amber-500/20 to-orange-600/20",
    border: "border-amber-500/20",
  },
  {
    id: 3,
    title: "AI Dashboard",
    category: "Dashboard",
    description: "Real-time analytics with intelligent insights.",
    image: "",
    link: "#",
    gradient: "from-blue-500/20 to-purple-600/20",
    border: "border-blue-500/20",
  },
  {
    id: 4,
    title: "Brand Identity",
    category: "Design",
    description: "Complete visual identity system for modern brands.",
    image: "",
    link: "#",
    gradient: "from-emerald-500/20 to-teal-600/20",
    border: "border-emerald-500/20",
  },
  {
    id: 5,
    title: "SaaS Platform",
    category: "Full Stack",
    description: "Scalable cloud platform with microservices architecture.",
    image: "",
    link: "#",
    gradient: "from-rose-500/20 to-pink-600/20",
    border: "border-rose-500/20",
  },
  {
    id: 6,
    title: "Mobile App",
    category: "iOS/Android",
    description: "Cross-platform mobile experience with native feel.",
    image: "",
    link: "#",
    gradient: "from-violet-500/20 to-indigo-600/20",
    border: "border-violet-500/20",
  },
  {
    id: 7,
    title: "Redocode Portfolio",
    category: "Frontend",
    description: "Luxury portfolio with cutting-edge animations.",
    image: "",
    link: "#",
    gradient: "from-amber-500/20 to-yellow-600/20",
    border: "border-amber-500/20",
  },
];
