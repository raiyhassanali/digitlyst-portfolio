import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import FadeIn from "@/components/common/FadeIn";
import { PROJECTS, TESTIMONIALS } from "@/constants";

import clientSarah from "@/assets/client-sarah.jpg";
import clientHassan from "@/assets/client-hassan.jpg";
import clientAyesha from "@/assets/client-ayesha.jpg";

const moreTestimonials = [
  ...TESTIMONIALS,
];

const Work = () => {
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

      <section className="px-6 md:px-20 pb-40 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {PROJECTS.map((project, i) => (
            <FadeIn key={project.title} delay={i * 0.1}>
              <div className={`glass-card overflow-hidden group hover:-translate-y-2 hover:shadow-[0_16px_48px_hsla(187,94%,43%,0.2)] hover:border-primary/30 transition-all duration-500 ${project.link ? "cursor-pointer" : ""}`}
                onClick={() => project.link && window.open(project.link, '_blank')}>
                <div className="aspect-video overflow-hidden bg-muted/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover saturate-[0.9] group-hover:saturate-[1.1] group-hover:scale-105 transition-all duration-600"
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="450"
                  />
                </div>
                <div className="p-7 md:p-8">
                  <span className="inline-block bg-primary/15 text-primary font-body font-medium text-[11px] uppercase tracking-[0.1em] px-3 py-1.5 rounded mb-4">
                    {project.category}
                  </span>
                  <div className="flex items-start justify-between">
                    <h3 className="font-display font-semibold text-2xl text-foreground mb-3">{project.title}</h3>
                    {project.link && <ArrowRight size={24} className="text-primary opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 shrink-0 mt-1" />}
                  </div>

                  <div className="space-y-3 mb-6">
                    <div>
                      <span className="font-body font-semibold text-sm text-primary">Challenge: </span>
                      <span className="font-body text-sm text-muted-foreground">{project.challenge}</span>
                    </div>
                    <div>
                      <span className="font-body font-semibold text-sm text-primary">Solution: </span>
                      <span className="font-body text-sm text-muted-foreground">{project.solution}</span>
                    </div>
                    <div>
                      <span className="font-body font-semibold text-sm text-primary italic">Result: </span>
                      <span className="font-body text-sm text-white font-semibold">{project.result}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-2">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs font-body font-medium text-primary/80 bg-primary/10 px-2.5 py-1 rounded">{t}</span>
                    ))}
                  </div>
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
                  <p className="font-body text-base text-muted-foreground italic leading-relaxed mb-6">{t.quote}</p>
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
          <a href="https://wa.me/923707797918" target="_blank" rel="noopener noreferrer" className="btn-primary-cta mt-10 inline-flex">
            Get My Free Strategy Audit <ArrowRight size={18} />
          </a>
        </FadeIn>
      </section>
    </div>
  );
};

export default Work;
