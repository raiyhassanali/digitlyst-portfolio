import { Link } from "react-router-dom";
import { ArrowRight, Layout, Bot, TrendingUp, ShoppingCart, Search, Headphones, Check, MessageSquare, Figma, Code, Rocket } from "lucide-react";
import FadeIn from "@/components/FadeIn";

const detailedServices = [
  { icon: Layout, title: "Website Development", desc: "Custom responsive websites built with modern tech. Fast, accessible, SEO-friendly.", timeline: "3-5 days", price: "From PKR 25,000" },
  { icon: Bot, title: "AI Chatbot Integration", desc: "24/7 customer support bots that handle FAQs, bookings, and lead capture automatically.", timeline: "2-3 days", price: "From PKR 15,000" },
  { icon: TrendingUp, title: "Conversion Optimization", desc: "Data-driven design decisions to maximize leads and sales from your existing traffic.", timeline: "3-5 days", price: "From PKR 20,000" },
  { icon: ShoppingCart, title: "E-Commerce Solutions", desc: "Full online stores with payment processing, inventory management, and order tracking.", timeline: "5-10 days", price: "From PKR 40,000" },
  { icon: Search, title: "SEO Optimization", desc: "Technical SEO, content optimization, and performance tuning for higher search rankings.", timeline: "Ongoing", price: "From PKR 12,000/mo" },
  { icon: Headphones, title: "Maintenance & Support", desc: "Ongoing updates, bug fixes, content changes, and performance monitoring.", timeline: "Ongoing", price: "From PKR 8,000/mo" },
];

const packages = [
  {
    name: "Starter Website",
    price: "PKR 25,000",
    timeline: "3-5 days",
    features: ["5 pages", "Mobile responsive", "Contact form", "SEO basics", "30-day support"],
  },
  {
    name: "Business Website + AI",
    price: "PKR 45,000",
    timeline: "5-7 days",
    badge: "MOST POPULAR",
    features: ["Everything in Starter", "AI chatbot", "Booking system OR e-commerce (5 products)", "Analytics setup", "Custom animations"],
  },
  {
    name: "Custom Build",
    price: "From PKR 75,000",
    timeline: "1-2 weeks",
    features: ["Unlimited pages", "Advanced features", "API integrations", "Multi-language", "Priority support"],
  },
];

const addOns = [
  "Monthly maintenance: PKR 8,000/month",
  "Content updates: PKR 3,000/month",
  "SEO optimization: PKR 12,000/month",
  "Additional AI features: PKR 10,000-20,000 one-time",
];

const processSteps = [
  { num: "01", icon: MessageSquare, title: "Discovery Call", description: "We listen to your goals, understand your audience, and outline the project scope. 15 minutes, no sales pitch." },
  { num: "02", icon: Figma, title: "Design & Approve", description: "We create 2-3 design mockups within 24-48 hours. You review, give feedback, and approve before we code." },
  { num: "03", icon: Code, title: "Build & Test", description: "Custom development with continuous testing across all devices. You get a preview link to track progress live." },
  { num: "04", icon: Rocket, title: "Launch & Support", description: "We deploy to your domain, set up analytics, train your team, and provide 30 days of free support." },
];

const Services = () => {
  return (
    <div>
      {/* Hero */}
      <section className="pt-48 pb-24 px-6 md:px-20 max-w-[1600px] mx-auto">
        <FadeIn>
          <span className="eyebrow">— SERVICES & PRICING</span>
          <h1 className="font-display font-bold text-foreground leading-tight mt-4 text-shadow-hero" style={{ fontSize: "clamp(48px, 8vw, 90px)" }}>
            What We Build<br /><span className="text-gradient">(And How Much It Costs)</span>
          </h1>
          <p className="font-body text-lg text-muted-foreground leading-relaxed mt-6 max-w-[700px]">
            Transparent pricing, clear timelines, no surprises. Pick a package or tell us what you need.
          </p>
        </FadeIn>
      </section>

      {/* Service Cards */}
      <section className="px-6 md:px-20 pb-32 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {detailedServices.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.1}>
              <div className="glass-card-alt p-8 h-full hover:-translate-y-1 hover:border-primary/40 transition-all duration-400">
                <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-5">
                  <s.icon size={28} className="text-primary" />
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground mb-3">{s.title}</h3>
                <p className="font-body text-[15px] text-muted-foreground leading-relaxed mb-5">{s.desc}</p>
                <div className="flex justify-between items-center border-t border-foreground/10 pt-4">
                  <span className="font-body text-sm text-dim">⏱ {s.timeline}</span>
                  <span className="font-display font-semibold text-sm text-primary">{s.price}</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Pricing Table */}
      <section id="pricing" className="section-padding section-overlay divider-line">
        <div className="max-w-[1600px] mx-auto">
          <FadeIn className="text-center mb-16">
            <span className="eyebrow">— PRICING PACKAGES</span>
            <h2 className="font-display font-semibold text-foreground mt-4" style={{ fontSize: "clamp(36px, 5vw, 60px)" }}>
              Simple, Honest Pricing
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1200px] mx-auto">
            {packages.map((pkg, i) => (
              <FadeIn key={pkg.name} delay={i * 0.15}>
                <div className={`glass-card p-8 h-full relative ${pkg.badge ? "border-primary/50 shadow-[0_0_30px_hsla(187,94%,43%,0.15)]" : ""}`}>
                  {pkg.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground font-body font-semibold text-[11px] uppercase tracking-wider px-4 py-1.5 rounded-full">
                      {pkg.badge}
                    </span>
                  )}
                  <h3 className="font-display font-semibold text-xl text-foreground mb-2">{pkg.name}</h3>
                  <p className="font-display font-bold text-3xl text-primary mb-1">{pkg.price}</p>
                  <p className="font-body text-sm text-dim mb-6">Timeline: {pkg.timeline}</p>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Check size={18} className="text-primary shrink-0 mt-0.5" />
                        <span className="font-body text-[15px] text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className={pkg.badge ? "btn-primary-cta w-full justify-center" : "btn-secondary-cta w-full justify-center"}>
                    Get Started <ArrowRight size={16} />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="section-padding">
        <div className="max-w-[900px] mx-auto">
          <FadeIn className="text-center mb-12">
            <h2 className="font-display font-semibold text-foreground text-3xl">Add-Ons & Monthly Retainers</h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {addOns.map((a, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="glass-card-alt p-5 flex items-center gap-3">
                  <Check size={18} className="text-primary shrink-0" />
                  <span className="font-body text-[15px] text-muted-foreground">{a}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding section-overlay divider-line">
        <div className="max-w-[1600px] mx-auto">
          <FadeIn className="text-center mb-20">
            <span className="eyebrow">— OUR PROCESS</span>
            <h2 className="font-display font-semibold text-foreground mt-4" style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>
              How We Work
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <FadeIn key={step.num} delay={i * 0.15} className="text-center">
                <div className="relative inline-block">
                  <div className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mx-auto">
                    <step.icon size={32} className="text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary flex items-center justify-center">
                    <span className="font-body font-semibold text-xs text-primary-foreground">{step.num}</span>
                  </div>
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mt-5">{step.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mt-3 max-w-[260px] mx-auto">{step.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding text-center" style={{ background: "var(--gradient-cta)" }}>
        <FadeIn>
          <h2 className="font-display font-bold text-foreground" style={{ fontSize: "clamp(36px, 6vw, 64px)" }}>
            Let's Discuss Your Project
          </h2>
          <p className="font-body text-lg text-muted-foreground mt-4 max-w-[600px] mx-auto">
            Not sure which package? Book a free call and we'll recommend the best fit.
          </p>
          <Link to="/contact" className="btn-primary-cta mt-10 inline-flex">
            Book a Free Call <ArrowRight size={18} />
          </Link>
        </FadeIn>
      </section>
    </div>
  );
};

export default Services;
