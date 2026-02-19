import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { useState } from "react";
import FadeIn from "@/components/FadeIn";
import CountUp from "@/components/CountUp";

import projectSalon from "@/assets/project-salon.jpg";
import projectRealestate from "@/assets/project-realestate.jpg";
import projectCafe from "@/assets/project-cafe.jpg";
import projectBoutique from "@/assets/project-boutique.jpg";
import projectStartup from "@/assets/project-startup.jpg";
import projectFitness from "@/assets/project-fitness.jpg";
import clientSarah from "@/assets/client-sarah.jpg";
import clientHassan from "@/assets/client-hassan.jpg";
import clientAyesha from "@/assets/client-ayesha.jpg";

const categories = ["All", "Salons & Spas", "Cafes & Restaurants", "Real Estate", "Boutiques", "Startups"];

const projects = [
  {
    image: projectSalon,
    category: "Salons & Spas",
    title: "Étoile Salon — AI Booking Transformation",
    challenge: "Manual phone bookings causing missed appointments and staff overwhelm. No online presence.",
    solution: "Built mobile-first website with integrated AI chatbot answering FAQs 24/7 and smart booking system.",
    metrics: [{ n: 180, s: "%", p: "+", l: "Bookings" }, { n: 4.2, s: "s", l: "Load Time" }, { n: 72, s: "h", l: "Delivery" }],
    tech: ["React", "Next.js", "Dialogflow", "Vercel"],
    testimonial: { quote: "Game-changer for our business. The chatbot handles 70% of common questions.", name: "Sarah Ahmed", role: "Owner", photo: clientSarah },
  },
  {
    image: projectRealestate,
    category: "Real Estate",
    title: "Maison Properties — Lead Generation Machine",
    challenge: "Beautiful properties but website looked outdated. No lead capture system.",
    solution: "Luxury dark-mode property showcase with advanced filtering, WhatsApp integration, and lead capture.",
    metrics: [{ n: 3, s: "x", l: "Leads" }, { n: 98, s: "/100", l: "Lighthouse" }, { n: 5, s: " Days", l: "Delivery" }],
    tech: ["HTML5", "CSS3", "Vanilla JS", "Netlify"],
  },
  {
    image: projectCafe,
    category: "Cafes & Restaurants",
    title: "Brew & Co — Online Ordering Revolution",
    challenge: "No online ordering system during pandemic. Losing customers to competitors with digital presence.",
    solution: "Built ordering website with menu management, payment integration, and real-time order tracking.",
    metrics: [{ n: 40, s: "%", p: "+", l: "Orders" }, { n: 2.8, s: "s", l: "Load Time" }, { n: 4, s: " Days", l: "Delivery" }],
    tech: ["React", "Stripe", "Firebase", "Vercel"],
  },
  {
    image: projectBoutique,
    category: "Boutiques",
    title: "StyleHouse — E-Commerce Launch",
    challenge: "Boutique selling only through Instagram DMs. No catalog, no payment processing, no scalability.",
    solution: "Full e-commerce platform with product catalog, secure payments, and order management dashboard.",
    metrics: [{ n: 250, s: "%", p: "+", l: "Sales" }, { n: 120, s: "+", l: "Products" }, { n: 7, s: " Days", l: "Delivery" }],
    tech: ["Next.js", "Shopify API", "TailwindCSS", "Vercel"],
  },
  {
    image: projectStartup,
    category: "Startups",
    title: "CloudBase — SaaS Landing Page",
    challenge: "Technical product but poor marketing presence. High bounce rate on existing site.",
    solution: "Conversion-optimized landing page with interactive demo, pricing calculator, and lead capture.",
    metrics: [{ n: 65, s: "%", l: "Bounce ↓" }, { n: 4, s: "x", l: "Sign-ups" }, { n: 3, s: " Days", l: "Delivery" }],
    tech: ["React", "GSAP", "TailwindCSS", "Netlify"],
  },
  {
    image: projectFitness,
    category: "Salons & Spas",
    title: "FitZone — Gym Membership Portal",
    challenge: "Paper-based membership tracking. No class scheduling or online payment options.",
    solution: "Member portal with class booking, payment processing, and trainer scheduling system.",
    metrics: [{ n: 90, s: "%", p: "+", l: "Retention" }, { n: 50, s: "+", l: "Classes" }, { n: 10, s: " Days", l: "Delivery" }],
    tech: ["React", "Node.js", "PostgreSQL", "Vercel"],
  },
];

const moreTestimonials = [
  { quote: "DIGITLYST delivered our salon website in 72 hours — exactly as promised. The AI booking system alone has saved us 10 hours a week.", name: "Sarah Ahmed", role: "Owner, Étoile Salon", photo: clientSarah },
  { quote: "The difference is night and day — they understand what small businesses need. Fast, affordable, no nonsense.", name: "Hassan Malik", role: "Founder, Maison Properties", photo: clientHassan },
  { quote: "Our cafe's website went from embarrassing to professional in one week. 40% more online orders.", name: "Ayesha Khan", role: "Co-Owner, Brew & Co Cafe", photo: clientAyesha },
];

const Work = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const filtered = activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <div>
      {/* Hero */}
      <section className="pt-48 pb-24 px-6 md:px-20 max-w-[1600px] mx-auto">
        <FadeIn>
          <span className="eyebrow">— CASE STUDIES</span>
          <h1 className="font-display font-bold text-foreground leading-tight mt-4 text-shadow-hero" style={{ fontSize: "clamp(48px, 8vw, 90px)" }}>
            Work We're Proud Of
          </h1>
          <p className="font-body text-lg text-muted-foreground leading-relaxed mt-6 max-w-[700px]">
            Real businesses. Real results. Every project includes the problem, our solution, and measurable outcomes.
          </p>
        </FadeIn>
      </section>

      {/* Filter + Grid */}
      <section className="px-6 md:px-20 pb-40 max-w-[1600px] mx-auto">
        <FadeIn className="flex flex-wrap gap-3 mb-16 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`font-body font-medium text-[13px] uppercase tracking-wider px-6 py-2.5 rounded-full border transition-all ${
                activeFilter === cat
                  ? "bg-primary/20 border-primary text-primary"
                  : "border-foreground/20 text-muted-foreground hover:border-primary/50 hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {filtered.map((project, i) => (
            <FadeIn key={project.title} delay={i * 0.1}>
              <div className="glass-card overflow-hidden group hover:-translate-y-2 hover:shadow-[0_16px_48px_hsla(187,94%,43%,0.2)] hover:border-primary/30 transition-all duration-500">
                <div className="aspect-video overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover saturate-[0.9] group-hover:saturate-[1.1] group-hover:scale-105 transition-all duration-600" loading="lazy" />
                </div>
                <div className="p-7 md:p-8">
                  <span className="inline-block bg-primary/15 text-primary font-body font-medium text-[11px] uppercase tracking-[0.1em] px-3 py-1.5 rounded mb-4">
                    {project.category}
                  </span>
                  <h3 className="font-display font-semibold text-2xl text-foreground mb-3">{project.title}</h3>

                  <div className="space-y-3 mb-6">
                    <div>
                      <span className="font-body font-semibold text-sm text-primary">Challenge: </span>
                      <span className="font-body text-sm text-muted-foreground">{project.challenge}</span>
                    </div>
                    <div>
                      <span className="font-body font-semibold text-sm text-primary">Solution: </span>
                      <span className="font-body text-sm text-muted-foreground">{project.solution}</span>
                    </div>
                  </div>

                  <div className="flex gap-8 mb-5">
                    {project.metrics.map((m) => (
                      <div key={m.l}>
                        <div className="font-display font-bold text-2xl text-primary">
                          <CountUp target={m.n} prefix={m.p} suffix={m.s} />
                        </div>
                        <div className="font-body font-medium text-xs text-dim uppercase tracking-wider mt-1">{m.l}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs font-body font-medium text-primary/80 bg-primary/10 px-2.5 py-1 rounded">{t}</span>
                    ))}
                  </div>

                  {project.testimonial && (
                    <div className="border-t border-foreground/10 pt-5 mt-5 flex items-start gap-3">
                      <img src={project.testimonial.photo} alt={project.testimonial.name} className="w-10 h-10 rounded-full object-cover border border-primary/30 shrink-0" />
                      <div>
                        <p className="font-body text-sm text-muted-foreground italic">"{project.testimonial.quote}"</p>
                        <p className="font-body text-xs text-dim mt-2">{project.testimonial.name}, {project.testimonial.role}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding section-overlay divider-line">
        <div className="max-w-[1600px] mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display font-semibold text-foreground" style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>
              What Clients Say After Launch
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {moreTestimonials.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.15}>
                <div className="bg-[hsla(216,50%,7%,0.7)] border border-foreground/10 border-l-4 border-l-primary rounded-xl p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, idx) => <Star key={idx} size={14} className="text-primary fill-primary" />)}
                  </div>
                  <p className="font-body text-[15px] text-muted-foreground italic leading-relaxed mb-6">{t.quote}</p>
                  <div className="flex items-center gap-3">
                    <img src={t.photo} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary/30" />
                    <div>
                      <p className="font-display font-semibold text-sm text-foreground">{t.name}</p>
                      <p className="font-body text-xs text-dim">{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding text-center" style={{ background: "var(--gradient-cta)" }}>
        <FadeIn>
          <h2 className="font-display font-bold text-foreground" style={{ fontSize: "clamp(36px, 6vw, 64px)" }}>
            Ready to become a case study?
          </h2>
          <Link to="/contact" className="btn-primary-cta mt-10 inline-flex">
            Book a Free Call <ArrowRight size={18} />
          </Link>
        </FadeIn>
      </section>
    </div>
  );
};

export default Work;
