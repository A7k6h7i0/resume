export const profile = {
  name: "Alex Morgan",
  title: "Creative Director & UI Designer",
  email: "alex.morgan@email.com",
  phone: "+1 (555) 123-4567",
  address: "San Francisco, CA",
  residence: "United States",
  age: 32,
  freelance: "Available",
  about:
    "I'm a creative director and UI designer with over 10 years of experience crafting digital products for startups and global brands. I specialize in material design systems, user-centered interfaces, and brand storytelling. My work blends aesthetics with usability to deliver memorable experiences across web and mobile.",
  profileImage:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop&crop=face",
  hoverImage:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&h=500&fit=crop&crop=face",
  cvUrl: "#",
};

export const socialLinks = [
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "Twitter", href: "#", icon: "twitter" },
  { label: "LinkedIn", href: "#", icon: "linkedin" },
  { label: "Dribbble", href: "#", icon: "dribbble" },
  { label: "Behance", href: "#", icon: "behance" },
] as const;

export const navItems = [
  { id: "about", label: "About Me" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "portfolio", label: "Portfolio" },
  { id: "references", label: "References" },
  { id: "statistics", label: "Statistics" },
  { id: "blog", label: "Blog" },
  { id: "clients", label: "Clients" },
  { id: "pricing", label: "Pricing" },
  { id: "calendar", label: "Calendar" },
  { id: "contact", label: "Contact" },
] as const;

export const skills = [
  { name: "UI / UX Design", percent: 95 },
  { name: "Web Development", percent: 85 },
  { name: "Brand Identity", percent: 90 },
  { name: "Motion Design", percent: 78 },
  { name: "Photography", percent: 72 },
  { name: "Project Management", percent: 88 },
];

export const interests = [
  { icon: "camera", label: "Photography" },
  { icon: "music", label: "Music" },
  { icon: "plane", label: "Travel" },
  { icon: "book", label: "Reading" },
  { icon: "coffee", label: "Coffee" },
  { icon: "gamepad", label: "Gaming" },
];

export const services = [
  {
    icon: "palette",
    title: "UI Design",
    description:
      "Crafting intuitive interfaces with material design principles and pixel-perfect attention to detail.",
  },
  {
    icon: "code",
    title: "Web Development",
    description:
      "Building responsive, performant websites with modern frameworks and clean, maintainable code.",
  },
  {
    icon: "smartphone",
    title: "Mobile Apps",
    description:
      "Designing and prototyping mobile experiences that delight users across iOS and Android platforms.",
  },
  {
    icon: "megaphone",
    title: "Brand Strategy",
    description:
      "Developing cohesive brand identities that communicate values and resonate with target audiences.",
  },
  {
    icon: "video",
    title: "Motion Graphics",
    description:
      "Creating engaging animations and micro-interactions that bring digital products to life.",
  },
  {
    icon: "search",
    title: "SEO & Analytics",
    description:
      "Optimizing digital presence with data-driven strategies for visibility and measurable growth.",
  },
];

export const experience = [
  {
    years: "2021 — Present",
    position: "Creative Director",
    workplace: "Pixel Studio Agency",
    description:
      "Leading a team of 12 designers and developers. Overseeing brand projects for Fortune 500 clients and managing the creative pipeline from concept to delivery.",
  },
  {
    years: "2018 — 2021",
    position: "Senior UI Designer",
    workplace: "TechFlow Inc.",
    description:
      "Designed and shipped 20+ web and mobile products. Established the company's design system and mentored junior designers.",
  },
  {
    years: "2015 — 2018",
    position: "UI/UX Designer",
    workplace: "Creative Labs",
    description:
      "Collaborated with cross-functional teams to deliver user-centered solutions for e-commerce and SaaS platforms.",
  },
  {
    years: "2013 — 2015",
    position: "Junior Designer",
    workplace: "StartUp Hub",
    description:
      "Assisted senior designers on branding projects, wireframing, and visual design for early-stage startups.",
  },
];

export const education = [
  {
    years: "2011 — 2013",
    name: "Master of Fine Arts",
    place: "California Institute of the Arts",
  },
  {
    years: "2007 — 2011",
    name: "Bachelor of Design",
    place: "Rhode Island School of Design",
  },
  {
    years: "2006 — 2007",
    name: "Design Foundation",
    place: "Art Center College of Design",
  },
];

export const portfolioCategories = [
  "All",
  "Web Design",
  "Branding",
  "Photography",
  "Mobile",
] as const;

export const portfolioItems = [
  {
    id: 1,
    title: "Minimal Dashboard",
    category: "Web Design",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Brand Identity Pack",
    category: "Branding",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Urban Photography",
    category: "Photography",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop",
  },
  {
    id: 4,
    title: "Fitness App UI",
    category: "Mobile",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
  },
  {
    id: 5,
    title: "E-Commerce Platform",
    category: "Web Design",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
  },
  {
    id: 6,
    title: "Coffee Shop Brand",
    category: "Branding",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop",
  },
  {
    id: 7,
    title: "Mountain Landscape",
    category: "Photography",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
  },
  {
    id: 8,
    title: "Banking App",
    category: "Mobile",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop",
  },
  {
    id: 9,
    title: "SaaS Landing Page",
    category: "Web Design",
    image:
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=600&fit=crop",
  },
];

export const references = [
  {
    quote:
      "Alex transformed our brand identity completely. His attention to detail and creative vision exceeded every expectation we had.",
    author: "Sarah Chen",
    position: "CEO, TechFlow Inc.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
  },
  {
    quote:
      "Working with Alex was a game-changer for our product. The UI he designed increased our user engagement by 40% within three months.",
    author: "Michael Roberts",
    position: "Product Manager, Pixel Studio",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  },
  {
    quote:
      "One of the most talented designers I've ever collaborated with. Alex brings both artistry and strategic thinking to every project.",
    author: "Emily Watson",
    position: "Marketing Director, Creative Labs",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
  },
];

export const statistics = [
  { value: 150, suffix: "+", label: "Projects Completed" },
  { value: 85, suffix: "+", label: "Happy Clients" },
  { value: 12, suffix: "", label: "Years Experience" },
  { value: 24, suffix: "", label: "Awards Won" },
];

export const blogPosts = [
  {
    id: 1,
    title: "The Future of Material Design in 2026",
    date: "March 15, 2026",
    excerpt:
      "Exploring how material design principles continue to evolve with new interaction patterns and accessibility standards.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "Building Design Systems That Scale",
    date: "February 28, 2026",
    excerpt:
      "A practical guide to creating component libraries that grow with your product and team.",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Micro-Interactions That Delight Users",
    date: "January 10, 2026",
    excerpt:
      "Small animations can make a big difference. Here's how to use motion design effectively in your UI.",
    image:
      "https://images.unsplash.com/photo-1618477388954-7852f725947e?w=600&h=400&fit=crop",
  },
];

export const clients = [
  { name: "TechFlow", logo: "TF" },
  { name: "PixelLab", logo: "PL" },
  { name: "CreativeHub", logo: "CH" },
  { name: "DesignCo", logo: "DC" },
  { name: "StartUpX", logo: "SX" },
  { name: "BrandWorks", logo: "BW" },
];

export const pricingPlans = [
  {
    title: "Basic",
    primaryPrice: "$49",
    secondaryPrice: "/hour",
    description: "Perfect for small projects and quick consultations.",
    features: ["UI Design", "2 Revisions", "Email Support", "5 Day Delivery"],
    primary: false,
    badge: null,
  },
  {
    title: "Professional",
    primaryPrice: "$99",
    secondaryPrice: "/hour",
    description: "Ideal for medium-sized projects with ongoing collaboration.",
    features: [
      "UI/UX Design",
      "Unlimited Revisions",
      "Priority Support",
      "3 Day Delivery",
      "Source Files",
    ],
    primary: true,
    badge: "Popular",
  },
  {
    title: "Enterprise",
    primaryPrice: "$199",
    secondaryPrice: "/hour",
    description: "Full-service design partnership for large-scale projects.",
    features: [
      "Full Design System",
      "Dedicated Manager",
      "24/7 Support",
      "Same Day Response",
      "All Source Files",
      "Brand Guidelines",
    ],
    primary: false,
    badge: null,
  },
];

export const busyDays = [3, 7, 12, 15, 18, 22, 25, 28];

export const contactInfo = {
  address: "742 Evergreen Terrace, San Francisco, CA 94102",
  email: "alex.morgan@email.com",
  phone: "+1 (555) 123-4567",
  lat: 37.7749,
  lng: -122.4194,
};
