import { ArrowRight, Check } from "lucide-react";
import FadeIn from "@/components/common/FadeIn";
import { DETAILED_SERVICES, PACKAGES, ADD_ONS, PROCESS_STEPS } from "@/constants";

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
          {DETAILED_SERVICES.map((s, i) => (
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
            {PACKAGES.map((pkg, i) => (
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
                  <a href="https://wa.me/923707797918" target="_blank" rel="noopener noreferrer" className={pkg.badge ? "btn-primary-cta w-full justify-center" : "btn-secondary-cta w-full justify-center"}>
                    Start My Growth Pack <ArrowRight size={16} />
                  </a>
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
            {ADD_ONS.map((a, i) => (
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
            {PROCESS_STEPS.map((step, i) => (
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
            Not sure which package? Message us on WhatsApp and we'll recommend the best fit.
          </p>
          <a href="https://wa.me/923707797918" target="_blank" rel="noopener noreferrer" className="btn-primary-cta mt-10 inline-flex">
            Get My Free Audit <ArrowRight size={18} />
          </a>
        </FadeIn>
      </section>
    </div>
  );
};

export default Services;
