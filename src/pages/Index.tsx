import { Link } from "react-router-dom";
import { ArrowRight, Zap, Star, Code, Layout, Bot, TrendingUp, Check, MessageSquare, Figma, Rocket, ChevronDown, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import FadeIn from "@/components/FadeIn";
import CountUp from "@/components/CountUp";
import HeroIllustration from "@/components/HeroIllustration";

import projectSalon from "@/assets/project-salon.jpg";
import projectRealestate from "@/assets/project-realestate.jpg";
import clientSarah from "@/assets/client-sarah.jpg";
import clientHassan from "@/assets/client-hassan.jpg";
import clientAyesha from "@/assets/client-ayesha.jpg";

const services = [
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
    title: "Conversion Optimization",
    description: "Beautiful websites don't matter if they don't convert. We design every page with a clear goal: turn visitors into leads, leads into customers.",
    features: ["A/B Testing Ready", "Analytics Setup", "CTA Optimization", "Performance Tuning"],
  },
];

const differentiators = [
  { title: "72-Hour Average Delivery", description: "Most projects ship within 3 days. Complex builds in 1-2 weeks max." },
  { title: "AI-Powered by Default", description: "Chatbots, booking systems, automation — built-in, not add-ons." },
  { title: "Transparent Pricing", description: "No hidden fees. You know the cost upfront. Starting at PKR 25,000." },
  { title: "100% Custom Code", description: "No page builders. No bloat. Just clean, performant code you own." },
];

const processSteps = [
  { num: "01", icon: MessageSquare, title: "Discovery Call", description: "15-minute call to understand your goals, audience, and must-have features. No sales pitch — just listening." },
  { num: "02", icon: Figma, title: "Design & Approve", description: "We design 2-3 page mockups in 24-48 hours. You review, request changes, approve. Then we build." },
  { num: "03", icon: Code, title: "Build & Test", description: "Custom code development begins. We test on all devices, optimize speed, integrate features." },
  { num: "04", icon: Rocket, title: "Launch & Support", description: "We deploy to your domain, train you on updates, and stick around for 30 days of free support." },
];

const testimonials = [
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

const faqs = [
  { q: "How long does a typical project take?", a: "Most 5-page websites are delivered in 3-5 days. Complex projects with custom features take 1-2 weeks. We'll give you an exact timeline after the discovery call." },
  { q: "Do you work with clients outside Lahore?", a: "Absolutely. We've worked with clients across Pakistan and internationally (US, UK, UAE). Everything is remote-friendly — calls via Zoom, updates via WhatsApp." },
  { q: "What if I need changes after launch?", a: "First 30 days: unlimited minor tweaks are free. After that, we offer monthly retainers starting at PKR 8,000/month for ongoing support and updates." },
  { q: "Can you redesign my existing website?", a: "Yes. We can rebuild from scratch OR migrate your content to a new design. If you're on WordPress, we can work with that too." },
  { q: "Do I own the code and design?", a: "100% yes. Once you've paid in full, you own everything — code, design files, content. No recurring licensing fees." },
];

const pricingFeatures = [
  "Custom design & development",
  "Mobile-responsive",
  "SEO optimized",
  "AI chatbot (optional)",
  "Contact forms & analytics",
  "30-day free support",
  "Hosting setup assistance",
  "Training included",
];

const Index = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div>
      {/* HERO */}
      <section className="min-h-screen relative flex items-center overflow-hidden">
        <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[55%_45%] items-center px-6 md:px-20 pt-20">
          <div className="relative z-10">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="eyebrow mb-5 block"
            >
              WEB DEVELOPMENT STUDIO
            </motion.span>

            <motion.h1
              className="font-display font-bold text-foreground leading-[1.05] tracking-tight text-shadow-hero"
              style={{ fontSize: "clamp(48px, 10vw, 110px)", letterSpacing: "-0.02em" }}
            >
              <motion.span
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="block"
              >
                We Build Websites
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.8 }}
                className="block text-gradient"
              >
                That Get You Clients
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="font-body text-lg text-muted-foreground leading-relaxed max-w-[580px] mt-7"
            >
              Fast turnaround. AI-powered features. Conversion-focused design. Trusted by 15+ businesses in Lahore and beyond.
            </motion.p>

            {/* Stat pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              {[
                { icon: Zap, text: "72-Hour Avg Turnaround" },
                { icon: Star, text: "98% Client Satisfaction" },
                { icon: Code, text: "100% Custom Code" },
              ].map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 + i * 0.15 }}
                  className="flex items-center gap-2.5 bg-primary/10 border border-primary/30 rounded-lg px-4 py-2.5"
                >
                  <Icon size={18} className="text-primary" />
                  <span className="font-body font-medium text-sm text-foreground">{text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="flex flex-wrap gap-5 mt-12"
            >
              <Link to="/contact" className="btn-primary-cta">
                Book a Free Call <ArrowRight size={18} />
              </Link>
              <Link to="/work" className="btn-secondary-cta">
                View Our Work
              </Link>
            </motion.div>

            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="mt-12"
            >
              <span className="font-body font-medium text-[13px] text-dim uppercase tracking-widest">Trusted by:</span>
              <div className="flex items-center gap-8 mt-4 opacity-40">
                {["Étoile Salon", "Maison Props", "Brew & Co", "TechVenture"].map((name) => (
                  <span key={name} className="font-display font-semibold text-foreground/60 text-sm tracking-wider hover:opacity-100 transition-opacity cursor-default">
                    {name}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Hero illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="animate-float">
              <HeroIllustration className="w-[500px] h-[500px]" />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <ArrowDown size={20} className="text-dim animate-bounce" />
          <span className="font-body font-medium text-[11px] text-dim uppercase tracking-[0.12em]">Scroll to explore</span>
        </motion.div>

        {/* Mobile illustration overlay */}
        <div className="absolute inset-0 lg:hidden flex items-center justify-center opacity-10 pointer-events-none">
          <HeroIllustration className="w-[400px] h-[400px]" />
        </div>
      </section>

      {/* LOGO MARQUEE */}
      <section className="bg-secondary/40 border-y border-foreground/[0.08] py-12 overflow-hidden">
        <FadeIn>
          <p className="font-display font-medium text-[15px] text-muted-foreground text-center mb-9">
            We've helped businesses in every stage of their growth trajectory.
          </p>
        </FadeIn>
        <div className="relative">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(2)].map((_, setIdx) => (
              <div key={setIdx} className="flex items-center gap-20 px-10">
                {["Étoile Salon", "Maison Properties", "Brew & Co", "TechVenture", "StyleHouse", "FitZone", "CloudBase", "UrbanBites"].map((name) => (
                  <span key={`${setIdx}-${name}`} className="font-display font-semibold text-foreground/30 text-lg tracking-wider hover:text-foreground/80 transition-all cursor-default">
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section-padding">
        <div className="max-w-[1600px] mx-auto">
          <FadeIn className="text-center max-w-[800px] mx-auto mb-20">
            <span className="eyebrow">— WHAT WE DO</span>
            <h2
              className="font-display font-semibold text-foreground leading-tight mt-4 text-shadow-section"
              style={{ fontSize: "clamp(36px, 6vw, 64px)" }}
            >
              Full-Stack Web Development<br />For Growth-Focused Businesses
            </h2>
            <p className="font-body text-[17px] text-muted-foreground leading-relaxed mt-5">
              From design to deployment, we handle everything. Fast, modern, and built to convert visitors into customers.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <FadeIn key={service.title} delay={i * 0.15}>
                <div className="glass-card-alt p-10 h-full hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_12px_40px_hsla(187,94%,43%,0.15)] transition-all duration-400">
                  <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-6">
                    <service.icon size={32} className="text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-[22px] text-foreground mb-4">{service.title}</h3>
                  <p className="font-body text-[15px] text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((f) => (
                      <span key={f} className="text-xs font-body font-medium text-primary bg-primary/10 px-3 py-1 rounded">{f}</span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="text-center mt-16">
            <Link to="/services" className="btn-secondary-cta">
              Explore All Services <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* WHY US */}
      <section className="section-padding section-overlay divider-line">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left">
            <span className="eyebrow">— WHY CHOOSE US</span>
            <h2
              className="font-display font-semibold text-foreground leading-tight mt-4 text-shadow-section"
              style={{ fontSize: "clamp(36px, 5vw, 60px)" }}
            >
              Not Your Typical<br />Web Agency
            </h2>
            <p className="font-body text-[17px] text-muted-foreground leading-relaxed mt-6 max-w-[600px]">
              Most agencies take weeks for basic updates and months for new sites. We've built our process around speed without sacrificing quality. We take on 3-5 projects at a time and give them our full focus.
            </p>
            <div className="mt-10 space-y-7">
              {differentiators.map((d, i) => (
                <FadeIn key={d.title} delay={i * 0.1}>
                  <div className="flex gap-4">
                    <div className="mt-1 shrink-0">
                      <Check size={22} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-lg text-foreground">{d.title}</h4>
                      <p className="font-body text-[15px] text-muted-foreground mt-2 leading-relaxed">{d.description}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 text-primary font-body font-semibold text-sm mt-9 hover:gap-3 transition-all">
              Learn Our Process <ArrowRight size={16} />
            </Link>
          </FadeIn>

          <FadeIn direction="right" className="hidden lg:flex items-center justify-center">
            <div className="animate-float" style={{ animationDelay: "2s" }}>
              <svg viewBox="0 0 500 500" className="w-[420px] h-[420px] illustration-glow" xmlns="http://www.w3.org/2000/svg">
                <g stroke="hsl(187 94% 43%)" strokeWidth="2" fill="none">
                  {/* Speed arrows converging */}
                  <path d="M100 250 L220 250" strokeDasharray="6 6" opacity="0.5" />
                  <path d="M280 250 L400 250" strokeDasharray="6 6" opacity="0.5" />
                  <path d="M250 100 L250 220" strokeDasharray="6 6" opacity="0.5" />
                  <path d="M250 280 L250 400" strokeDasharray="6 6" opacity="0.5" />
                  {/* Center node */}
                  <circle cx="250" cy="250" r="40" opacity="0.6" />
                  <circle cx="250" cy="250" r="10" fill="hsl(187 94% 43%)" opacity="0.4" />
                  {/* Clock elements */}
                  <circle cx="250" cy="250" r="100" strokeDasharray="10 14" opacity="0.3">
                    <animateTransform attributeName="transform" type="rotate" from="0 250 250" to="360 250 250" dur="15s" repeatCount="indefinite" />
                  </circle>
                  {/* Growth arrows */}
                  <path d="M120 380 L200 300 L280 320 L380 200" strokeWidth="2.5" opacity="0.6">
                    <animate attributeName="opacity" values="0.3;0.8;0.3" dur="4s" repeatCount="indefinite" />
                  </path>
                  <polygon points="380,200 370,218 388,212" fill="hsl(187 94% 43%)" opacity="0.6" />
                  {/* Outer ring */}
                  <circle cx="250" cy="250" r="160" strokeDasharray="4 8" opacity="0.15" />
                  {/* Corner nodes */}
                  <circle cx="100" cy="250" r="5" fill="hsl(187 94% 43%)" opacity="0.5" />
                  <circle cx="400" cy="250" r="5" fill="hsl(187 94% 43%)" opacity="0.5" />
                  <circle cx="250" cy="100" r="5" fill="hsl(187 94% 43%)" opacity="0.5" />
                  <circle cx="250" cy="400" r="5" fill="hsl(187 94% 43%)" opacity="0.5" />
                </g>
              </svg>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="section-padding">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <FadeIn direction="left">
              <span className="eyebrow">— RECENT PROJECTS</span>
              <h2
                className="font-display font-semibold text-foreground leading-tight mt-4"
                style={{ fontSize: "clamp(40px, 6vw, 64px)" }}
              >
                Work We're Proud Of
              </h2>
            </FadeIn>
            <FadeIn direction="right">
              <Link to="/work" className="btn-secondary-cta">
                View All Projects <ArrowRight size={16} />
              </Link>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {[
              {
                image: projectSalon,
                category: "SALON & SPA",
                title: "Étoile Salon — Online Booking Transformation",
                description: "Built a modern website with integrated AI chatbot and booking system. Increased online bookings by 180% in first month.",
                metrics: [
                  { number: 180, suffix: "%", prefix: "+", label: "Bookings" },
                  { number: 4.2, suffix: "s", label: "Load Time" },
                  { number: 72, suffix: "h", label: "Delivery" },
                ],
              },
              {
                image: projectRealestate,
                category: "REAL ESTATE",
                title: "Maison Properties — Lead Gen Machine",
                description: "Conversion-optimized property showcase with advanced filtering and WhatsApp integration. 3x more qualified leads.",
                metrics: [
                  { number: 3, suffix: "x", label: "Leads" },
                  { number: 98, suffix: "/100", label: "Lighthouse" },
                  { number: 5, suffix: " Days", label: "Delivery" },
                ],
              },
            ].map((project, i) => (
              <FadeIn key={project.title} delay={i * 0.2}>
                <div className="glass-card overflow-hidden group hover:-translate-y-2 hover:shadow-[0_16px_48px_hsla(187,94%,43%,0.2)] hover:border-primary/30 transition-all duration-500">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover saturate-[0.9] group-hover:saturate-[1.1] group-hover:scale-105 transition-all duration-600"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7 md:p-8">
                    <span className="inline-block bg-primary/15 text-primary font-body font-medium text-[11px] uppercase tracking-[0.1em] px-3 py-1.5 rounded mb-4">
                      {project.category}
                    </span>
                    <h3 className="font-display font-semibold text-2xl text-foreground mb-3">{project.title}</h3>
                    <p className="font-body text-[15px] text-muted-foreground leading-relaxed mb-6">{project.description}</p>
                    <div className="flex gap-8 mb-5">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-display font-bold text-3xl text-primary">
                            <CountUp target={m.number} prefix={m.prefix} suffix={m.suffix} />
                          </div>
                          <div className="font-body font-medium text-xs text-dim uppercase tracking-wider mt-1">{m.label}</div>
                        </div>
                      ))}
                    </div>
                    <Link to="/work" className="inline-flex items-center gap-2 text-primary font-body font-semibold text-sm hover:translate-x-1 transition-transform">
                      View Case Study <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS TIMELINE */}
      <section className="section-padding bg-secondary/50 divider-line border-b border-foreground/[0.08]">
        <div className="max-w-[1600px] mx-auto">
          <FadeIn className="text-center max-w-[700px] mx-auto mb-20">
            <span className="eyebrow">— HOW WE WORK</span>
            <h2 className="font-display font-semibold text-foreground leading-tight mt-4" style={{ fontSize: "clamp(36px, 5vw, 60px)" }}>
              From Idea to Launch in 4 Steps
            </h2>
            <p className="font-body text-[15px] text-muted-foreground leading-relaxed mt-4">
              Our streamlined process gets you online fast without cutting corners.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-primary/30" />

            {processSteps.map((step, i) => (
              <FadeIn key={step.num} delay={i * 0.15} className="text-center relative">
                <div className="relative inline-block">
                  <div className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mx-auto">
                    <step.icon size={32} className="text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary flex items-center justify-center">
                    <span className="font-body font-semibold text-xs text-primary-foreground">{step.num}</span>
                  </div>
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground mt-5">{step.title}</h3>
                <p className="font-body text-[15px] text-muted-foreground leading-relaxed mt-3 max-w-[240px] mx-auto">{step.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding">
        <div className="max-w-[1600px] mx-auto">
          <FadeIn className="text-center mb-16">
            <span className="eyebrow">— CLIENT VOICES</span>
            <h2 className="font-display font-semibold text-foreground leading-tight mt-4" style={{ fontSize: "clamp(36px, 5vw, 60px)" }}>
              What Our Clients Say
            </h2>
            <p className="font-body text-[15px] text-muted-foreground mt-4">Real feedback from real businesses we've helped grow.</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.15}>
                <div className="bg-[hsla(216,50%,7%,0.7)] border border-foreground/10 border-l-4 border-l-primary rounded-xl p-9 h-full relative">
                  <span className="font-display font-bold text-7xl text-primary/15 absolute top-4 left-6">"</span>
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={16} className="text-primary fill-primary" />
                    ))}
                  </div>
                  <p className="font-body text-[17px] text-muted-foreground leading-relaxed italic mb-7">{t.quote}</p>
                  <div className="flex items-center gap-4">
                    <img src={t.photo} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-primary/30" />
                    <div>
                      <p className="font-display font-semibold text-foreground">{t.name}</p>
                      <p className="font-body text-sm text-dim mt-1">{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING TEASER */}
      <section className="section-padding bg-[hsla(216,50%,7%,0.7)] divider-line text-center">
        <div className="max-w-[1600px] mx-auto">
          <FadeIn>
            <span className="eyebrow">— TRANSPARENT PRICING</span>
            <h2 className="font-display font-semibold text-foreground leading-tight mt-4" style={{ fontSize: "clamp(36px, 5vw, 60px)" }}>
              Know What You're Paying For
            </h2>
            <p className="font-body text-[15px] text-muted-foreground mt-4">No hidden fees. No surprises. Just honest, upfront pricing.</p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="font-display font-bold text-primary mt-8" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>
              Starting from PKR 25,000
            </p>
            <p className="font-body text-[15px] text-dim mt-4">
              For a complete 5-page website with mobile design, SEO setup, and 30 days support.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[700px] mx-auto mt-12">
              {pricingFeatures.map((f) => (
                <div key={f} className="flex items-center gap-3">
                  <Check size={20} className="text-primary shrink-0" />
                  <span className="font-body font-medium text-[15px] text-muted-foreground">{f}</span>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.4} className="mt-12">
            <Link to="/services" className="btn-secondary-cta">
              See Full Pricing <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="max-w-[1600px] mx-auto">
          <FadeIn className="text-center mb-16">
            <span className="eyebrow">— FAQ</span>
            <h2 className="font-display font-semibold text-foreground leading-tight mt-4" style={{ fontSize: "clamp(36px, 5vw, 60px)" }}>
              Questions? We've Got Answers
            </h2>
          </FadeIn>
          <div className="max-w-[900px] mx-auto">
            {faqs.map((faq, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="border-b border-foreground/10 py-7">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between text-left group"
                  >
                    <span className="font-display font-semibold text-xl text-foreground group-hover:text-primary transition-colors">{faq.q}</span>
                    <ChevronDown
                      size={22}
                      className={`text-dim shrink-0 ml-4 transition-transform duration-300 ${openFaq === i ? "rotate-180 text-primary" : ""}`}
                    />
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: openFaq === i ? "auto" : 0, opacity: openFaq === i ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="font-body text-[16px] text-muted-foreground leading-relaxed mt-5">{faq.a}</p>
                  </motion.div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        className="section-padding text-center relative overflow-hidden divider-line"
        style={{ borderTopColor: "hsla(187, 94%, 43%, 0.3)", background: "var(--gradient-cta)" }}
      >
        {/* Background illustration */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none">
          <svg viewBox="0 0 800 400" className="w-full max-w-[800px]" xmlns="http://www.w3.org/2000/svg">
            <g stroke="hsl(187 94% 43%)" strokeWidth="1.5" fill="none">
              <circle cx="400" cy="200" r="150" />
              <circle cx="400" cy="200" r="100" />
              <circle cx="400" cy="200" r="50" />
              <line x1="100" y1="200" x2="700" y2="200" />
              <line x1="400" y1="0" x2="400" y2="400" />
            </g>
          </svg>
        </div>

        <div className="relative z-10 max-w-[800px] mx-auto">
          <FadeIn>
            <h2 className="font-display font-bold text-foreground leading-tight" style={{ fontSize: "clamp(40px, 7vw, 72px)" }}>
              Ready to Build a Website That Works?
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="font-body text-lg text-muted-foreground leading-relaxed mt-6 max-w-[680px] mx-auto">
              Book a free 15-minute call. No sales pitch — just honest advice on what your business needs.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <Link to="/contact" className="btn-primary-cta !py-5 !px-16 !text-[17px] mt-12 inline-flex">
              Book Your Free Call <ArrowRight size={20} />
            </Link>
          </FadeIn>
          <FadeIn delay={0.4}>
            <p className="font-body text-sm text-dim mt-6">
              Prefer email? Reach us at{" "}
              <a href="mailto:hello@digitlyst.com" className="text-primary border-b border-transparent hover:border-primary transition-colors">
                hello@digitlyst.com
              </a>
            </p>
          </FadeIn>
        </div>
      </section>
    </div>
  );
};

export default Index;
