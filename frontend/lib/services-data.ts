import { Zap, Palette, Code, Rocket, Smartphone, Shield } from "lucide-react";

export interface Service {
  id: string;
  slug: string;
  icon: any;
  title: string;
  shortDescription: string;
  description: string;
  fullDescription: string;
  features: string[];
  benefits: string[];
  image: string;
  technologies: string[];
}

export const servicesData: Service[] = [
  {
    id: "1",
    slug: "ui-ux-design",
    icon: Palette,
    title: "UI/UX Design",
    shortDescription: "Beautiful and intuitive designs that users love",
    description:
      "We create stunning user interfaces and experiences that engage your audience",
    fullDescription:
      "Our UI/UX design services focus on creating beautiful, intuitive, and user-centered digital experiences. We combine research, strategy, and creativity to design interfaces that not only look great but also drive user engagement and conversions. From wireframes to high-fidelity prototypes, we handle every aspect of the design process.",
    features: [
      "User Research & Analysis",
      "Wireframing & Prototyping",
      "Visual Design",
      "Interaction Design",
      "Usability Testing",
      "Design Systems",
    ],
    benefits: [
      "Increased user engagement",
      "Higher conversion rates",
      "Improved brand perception",
      "Better user retention",
      "Reduced support costs",
    ],
    image: "/ui-ux-design-concept.png",
    technologies: ["Figma", "Adobe XD", "Sketch", "Protopie"],
  },
  {
    id: "2",
    slug: "web-development",
    icon: Code,
    title: "Web Development",
    shortDescription: "Fast, scalable, and secure web applications",
    description:
      "Custom web applications built with modern technologies and best practices",
    fullDescription:
      "We build robust, scalable web applications using the latest technologies and frameworks. Our development process emphasizes clean code, performance optimization, and security. Whether you need a simple website or a complex web application, we have the expertise to deliver.",
    features: [
      "Frontend Development",
      "Backend Development",
      "Full-Stack Solutions",
      "API Development",
      "Database Design",
      "Cloud Integration",
    ],
    benefits: [
      "Fast loading times",
      "Scalable architecture",
      "Enhanced security",
      "Better SEO performance",
      "Easy maintenance",
    ],
    image: "/web-development.jpg",
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL"],
  },
  {
    id: "3",
    slug: "performance-optimization",
    icon: Zap,
    title: "Performance Optimization",
    shortDescription: "Optimized for speed and user experience",
    description: "Maximize your application's speed and efficiency",
    fullDescription:
      "Performance is critical for user satisfaction and SEO rankings. We analyze your application, identify bottlenecks, and implement optimization strategies. From code splitting to image optimization, we ensure your application runs at peak performance.",
    features: [
      "Code Optimization",
      "Image Optimization",
      "Caching Strategies",
      "CDN Integration",
      "Database Optimization",
      "Monitoring & Analytics",
    ],
    benefits: [
      "Faster page load times",
      "Better SEO rankings",
      "Improved user experience",
      "Reduced server costs",
      "Higher conversion rates",
    ],
    image: "/performance-optimization.jpg",
    technologies: ["Lighthouse", "WebPageTest", "New Relic", "Datadog"],
  },
  {
    id: "4",
    slug: "deployment-maintenance",
    icon: Rocket,
    title: "Deployment & Maintenance",
    shortDescription: "Seamless deployment and maintenance",
    description:
      "Reliable deployment and ongoing support for your applications",
    fullDescription:
      "We handle the entire deployment process and provide ongoing maintenance to keep your applications running smoothly. Our team ensures zero-downtime deployments, automated backups, and 24/7 monitoring.",
    features: [
      "CI/CD Pipeline Setup",
      "Zero-Downtime Deployment",
      "Automated Backups",
      "Security Monitoring",
      "Performance Monitoring",
      "Incident Response",
    ],
    benefits: [
      "Reduced downtime",
      "Automated updates",
      "Enhanced security",
      "Peace of mind",
      "Faster issue resolution",
    ],
    image: "/deployment.jpg",
    technologies: ["Vercel", "Docker", "Kubernetes", "GitHub Actions"],
  },
  {
    id: "5",
    slug: "mobile-design",
    icon: Smartphone,
    title: "Mobile Design",
    shortDescription: "Responsive designs for all devices",
    description: "Mobile-first design approach for seamless experiences",
    fullDescription:
      "In today's mobile-first world, responsive design is essential. We create designs that look and function beautifully on all devices. Our mobile-first approach ensures optimal user experience across smartphones, tablets, and desktops.",
    features: [
      "Mobile-First Design",
      "Responsive Layouts",
      "Touch Optimization",
      "Cross-Browser Testing",
      "Progressive Web Apps",
      "Native App Design",
    ],
    benefits: [
      "Wider audience reach",
      "Better mobile rankings",
      "Improved engagement",
      "Consistent experience",
      "Future-proof design",
    ],
    image: "/mobile-design.jpg",
    technologies: [
      "React Native",
      "Flutter",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },
  {
    id: "6",
    slug: "security-compliance",
    icon: Shield,
    title: "Security & Compliance",
    shortDescription: "Secure and compliant applications",
    description: "Protect your data with enterprise-grade security",
    fullDescription:
      "Security is paramount in today's digital landscape. We implement industry-standard security practices and ensure compliance with regulations like GDPR, CCPA, and more. Our security-first approach protects your data and your users.",
    features: [
      "Security Audits",
      "Penetration Testing",
      "SSL/TLS Implementation",
      "Data Encryption",
      "Access Control",
      "Compliance Management",
    ],
    benefits: [
      "Protected user data",
      "Regulatory compliance",
      "Reduced security risks",
      "Enhanced trust",
      "Legal protection",
    ],
    image: "/digital-security-abstract.png",
    technologies: ["OAuth 2.0", "JWT", "SSL/TLS", "OWASP"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return servicesData.find((service) => service.slug === slug);
}
