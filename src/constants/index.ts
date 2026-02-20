import { Layout, Bot, TrendingUp, MessageSquare, Figma, Code, Rocket, Search, Headphones, LucideIcon, Zap, DollarSign, Heart } from "lucide-react";
import {
    Service,
    Differentiator,
    ProcessStep,
    Testimonial,
    FAQ,
    NavLink,
    Project,
    DetailedService
} from "../types";

import projectRealestate from "../assets/project-realestate.jpg";
import projectCafe from "../assets/cafe.png";
import projectBarber from "../assets/barber-lhr.jpg";
import clientSarah from "../assets/client-sarah.jpg";
import clientHassan from "../assets/client-hassan.jpg";
import clientAyesha from "../assets/client-ayesha.jpg";

export interface Value {
    icon: LucideIcon;
    title: string;
    desc: string;
}

export const NAV_LINKS: NavLink[] = [
    { label: "Work", path: "/work" },
    { label: "Services", path: "/services" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
];

export const SERVICES: Service[] = [
    {
        icon: Layout,
        title: "Website Development",
        description: "Custom-coded websites that load fast, look stunning, and convert. No templates, no WordPress bloat. React, Next.js, or static HTML — we build what fits.",
        features: ["Responsive Design", "SEO Optimized", "Fast Load Times", "Custom Code"],
    },
    {
        icon: Bot,
        title: "AI-Powered Features",
        description: "Smart chatbots that answer customer questions 24/7. Automated booking systems. AI-driven content suggestions. Tech your competitors wish they had.",
        features: ["AI Chatbots", "Smart Booking", "Automation", "Lead Capture"],
    },
    {
        icon: TrendingUp,
        title: "SEO & Social Media",
        description: "Increase your reach with professional SEO and Social Media Management. We handle your IG and Fb management to keep your audience engaged and growing.",
        features: ["SEO Optimization", "IG & FB Management", "Content Strategy", "Growth Analytics"],
    },
];

export const DETAILED_SERVICES: DetailedService[] = [
    { icon: Layout, title: "Website Development", desc: "Custom responsive websites built with modern tech. Fast, accessible, SEO-friendly.", timeline: "3-5 days", price: "From PKR 25,000" },
    { icon: Search, title: "SEO Optimization", desc: "Technical SEO, content optimization, and performance tuning for higher search rankings.", timeline: "Ongoing", price: "From PKR 12,000/mo" },
    { icon: TrendingUp, title: "IG & FB Management", desc: "Professional social media management for Instagram and Facebook. Content creation and engagement.", timeline: "Monthly", price: "From PKR 15,000/mo" },
    { icon: Bot, title: "AI Chatbot Integration", desc: "24/7 customer support bots that handle FAQs, bookings, and lead capture automatically.", timeline: "2-3 days", price: "From PKR 15,000" },
    { icon: Code, title: "Custom Coded Websites", desc: "Performance-first, custom-coded web solutions tailored to your unique business logic and design needs.", timeline: "5-10 days", price: "From PKR 40,000" },
    { icon: Headphones, title: "Maintenance & Support", desc: "Ongoing updates, bug fixes, content changes, and performance monitoring.", timeline: "Ongoing", price: "From PKR 8,000/mo" },
];

export const DIFFERENTIATORS: Differentiator[] = [
    { title: "72-Hour Average Delivery", description: "Most projects ship within 3 days. Complex builds in 1-2 weeks max." },
    { title: "AI-Powered by Default", description: "Chatbots, booking systems, automation — built-in, not add-ons." },
    { title: "Transparent Pricing", description: "No hidden fees. You know the cost upfront. Starting at PKR 25,000." },
    { title: "100% Custom Code", description: "No page builders. No bloat. Just clean, performant code you own." },
];

export const PROCESS_STEPS: ProcessStep[] = [
    { num: "01", icon: MessageSquare, title: "Discovery Call", description: "15-minute call to understand your goals, audience, and must-have features. No sales pitch — just listening." },
    { num: "02", icon: Figma, title: "Design & Approve", description: "We design 2-3 page mockups in 24-48 hours. You review, request changes, approve. Then we build." },
    { num: "03", icon: Code, title: "Build & Test", description: "Custom code development begins. We test on all devices, optimize speed, integrate features." },
    { num: "04", icon: Rocket, title: "Launch & Support", description: "We deploy to your domain, train you on updates, and stick around for 30 days of free support." },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        quote: "DIGITLYST delivered our salon website in 72 hours — exactly as promised. The AI booking system alone has saved us 10 hours a week. Highly recommend.",
        name: "Sarah Ahmed",
        role: "Owner, Étoile Salon",
        photo: clientSarah,
    },
    {
        quote: "We tried two other agencies before finding DIGITLYST. The difference is night and day — they actually understand what small businesses need. Fast, affordable, no nonsense.",
        name: "Hassan Malik",
        role: "Founder, Maison Properties",
        photo: clientHassan,
    },
    {
        quote: "Our cafe's website went from embarrassing to professional in one week. Customers are impressed, and we're seeing 40% more online orders. Worth every rupee.",
        name: "Ayesha Khan",
        role: "Co-Owner, Brew & Co Cafe",
        photo: clientAyesha,
    },
];

export const FAQS: FAQ[] = [
    { q: "How long does a typical project take?", a: "Most 5-page websites are delivered in 3-5 days. Complex projects with custom features take 1-2 weeks. We'll give you an exact timeline after the discovery call." },
    { q: "Do you work with clients outside Lahore?", a: "Absolutely. We've worked with clients across Pakistan and internationally (US, UK, UAE). Everything is remote-friendly — calls via Zoom, updates via WhatsApp." },
    { q: "What if I need changes after launch?", a: "First 30 days: unlimited minor tweaks are free. After that, we offer monthly retainers starting at PKR 8,000/month for ongoing support and updates." },
    { q: "Can you redesign my existing website?", a: "Yes. We can rebuild from scratch OR migrate your content to a new design. If you're on WordPress, we can work with that too." },
    { q: "Do I own the code and design?", a: "100% yes. Once you've paid in full, you own everything — code, design files, content. No recurring licensing fees." },
];

export const PRICING_FEATURES = [
    "Custom design & development",
    "Mobile-responsive",
    "SEO optimized",
    "AI chatbot (optional)",
    "Contact forms & analytics",
    "30-day free support",
    "Hosting setup assistance",
    "Training included",
];

export const PROJECTS: Project[] = [
    {
        image: projectCafe,
        category: "Web Development",
        title: "Urban Coffee Haven — Modern Cafe Experience",
        challenge: "Traditional cafe needed a digital presence to showcase their premium blends and cozy atmosphere.",
        solution: "A custom-coded, high-performance website with specialized menu layout and high-end aesthetics.",
        result: "40% increase in online inquiries within 30 days.",
        tech: ["React", "TailwindCSS", "Framer Motion"],
        link: "https://urban-coffee-haven.lovable.app"
    },
    {
        image: projectRealestate,
        category: "Web Development",
        title: "Flow Studio Lyric — Production Portfolio",
        challenge: "A creative studio needed a high-performance portfolio to showcase their high-resolution production work.",
        solution: "A custom-coded, ultra-fast portfolio with immersive design and seamless navigation.",
        result: "98/100 Lighthouse performance score on launch.",
        tech: ["React", "Vite", "TailwindCSS"],
        link: "https://flow-studio-lyric.lovable.app/"
    },
    {
        image: projectBarber,
        category: "Web Development",
        title: "Barber Shop LHR — Men's Grooming Platform",
        challenge: "A local barber shop needed an online presence to showcase styles and drive customer visits.",
        solution: "A modern, mobile-first website with specialized service display and high-end imagery.",
        result: "2x increase in walk-in leads via mobile bookings.",
        tech: ["React", "TailwindCSS", "Framer Motion"],
        link: "https://barbershoplhr.lovable.app/"
    },
];

export const PACKAGES = [
    {
        name: "Starter Website",
        price: "PKR 25,000",
        timeline: "3-5 days",
        features: ["5 pages", "Mobile responsive", "Contact form", "SEO basics", "Social Media setup"],
    },
    {
        name: "Business Growth",
        price: "PKR 55,000",
        timeline: "7-10 days",
        badge: "MOST POPULAR",
        features: ["Everything in Starter", "SEO Optimization", "IG & FB Management (1 month)", "AI chatbot", "Custom Coded Features"],
    },
    {
        name: "Full Digital Presence",
        price: "From PKR 85,000",
        timeline: "2-3 weeks",
        features: ["Fully Custom Coded Web", "Advanced SEO", "Full Social Media Management", "API integrations", "Priority support"],
    },
];

export const ADD_ONS = [
    "Monthly maintenance: PKR 8,000/month",
    "Content updates: PKR 3,000/month",
    "SEO optimization: PKR 12,000/month",
    "Additional AI features: PKR 10,000-20,000 one-time",
];

export const VALUES: Value[] = [
    { icon: Zap, title: "Speed Without Shortcuts", desc: "We deliver fast because we're focused, not because we cut corners. Quality and speed aren't mutually exclusive." },
    { icon: DollarSign, title: "Transparent Pricing", desc: "You'll know exactly what you're paying before we write a single line of code. No scope creep surprises." },
    { icon: Code, title: "Custom Code, Always", desc: "Templates are for templates. Your business is unique — your website should be too. Clean, maintainable code you own." },
    { icon: Heart, title: "Client Success = Our Success", desc: "We measure our work by your results: more bookings, more leads, more sales. Your growth is our portfolio." },
];
