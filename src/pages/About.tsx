import { Link } from "react-router-dom";
import { ArrowRight, Zap, DollarSign, Code, Heart } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import founderImg from "@/assets/founder.jpg";

const values = [
  { icon: Zap, title: "Speed Without Shortcuts", desc: "We deliver fast because we're focused, not because we cut corners. Quality and speed aren't mutually exclusive." },
  { icon: DollarSign, title: "Transparent Pricing", desc: "You'll know exactly what you're paying before we write a single line of code. No scope creep surprises." },
  { icon: Code, title: "Custom Code, Always", desc: "Templates are for templates. Your business is unique — your website should be too. Clean, maintainable code you own." },
  { icon: Heart, title: "Client Success = Our Success", desc: "We measure our work by your results: more bookings, more leads, more sales. Your growth is our portfolio." },
];

const techStack = [
  "React", "Next.js", "TailwindCSS", "Node.js", "Python", "TypeScript", "Vercel", "Netlify", "GSAP", "PostgreSQL",
];

const About = () => {
  return (
    <div>
      {/* Hero */}
      <section className="pt-48 pb-24 px-6 md:px-20 max-w-[1600px] mx-auto">
        <FadeIn>
          <span className="eyebrow">— ABOUT US</span>
          <h1 className="font-display font-bold text-foreground leading-tight mt-4 text-shadow-hero" style={{ fontSize: "clamp(40px, 7vw, 80px)" }}>
            Hi, I'm the Person Behind DIGITLYST.
          </h1>
          <p className="font-body text-lg text-muted-foreground leading-relaxed mt-6 max-w-[700px]">
            I built this studio to help businesses like yours win online — without the hassle of slow agencies, hidden fees, or template garbage.
          </p>
        </FadeIn>
      </section>

      {/* Founder Story */}
      <section className="px-6 md:px-20 pb-32 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left">
            <div className="glass-card overflow-hidden">
              <img src={founderImg} alt="Founder" className="w-full h-auto object-cover" />
            </div>
          </FadeIn>
          <FadeIn direction="right">
            <h2 className="font-display font-semibold text-foreground text-3xl mb-6">The Story</h2>
            <div className="space-y-5 font-body text-[17px] text-muted-foreground leading-relaxed">
              <p>
                I started DIGITLYST after watching too many small businesses get burned by the web development industry. Agencies charging lakhs for WordPress sites. Freelancers disappearing mid-project. Templates that all look the same.
              </p>
              <p>
                The vision was simple: build a studio that delivers premium websites at honest prices, in days not months. Every project gets the same attention to detail — whether it's a salon in Lahore or a startup in London.
              </p>
              <p>
                We specialize in two things: <span className="text-primary font-medium">speed</span> and <span className="text-primary font-medium">results</span>. We don't take on 50 clients at once. We focus on 3-5 projects, give them everything we've got, and deliver something worth talking about.
              </p>
            </div>
            <Link to="/contact" className="btn-primary-cta mt-8 inline-flex">
              Work With Us <ArrowRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding section-overlay divider-line">
        <div className="max-w-[1600px] mx-auto">
          <FadeIn className="text-center mb-16">
            <span className="eyebrow">— OUR VALUES</span>
            <h2 className="font-display font-semibold text-foreground mt-4" style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>
              What We Stand For
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[1000px] mx-auto">
            {values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.15}>
                <div className="glass-card-alt p-8 h-full hover:-translate-y-1 hover:border-primary/40 transition-all duration-400">
                  <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-5">
                    <v.icon size={28} className="text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-foreground mb-3">{v.title}</h3>
                  <p className="font-body text-[15px] text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="section-padding">
        <div className="max-w-[1600px] mx-auto text-center">
          <FadeIn>
            <span className="eyebrow">— TECH STACK</span>
            <h2 className="font-display font-semibold text-foreground mt-4 text-3xl">Technologies We Love</h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex flex-wrap justify-center gap-4 mt-12 max-w-[800px] mx-auto">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-body font-medium text-sm text-muted-foreground bg-secondary/50 border border-foreground/10 px-5 py-3 rounded-lg hover:text-primary hover:border-primary/30 transition-all"
                >
                  {tech}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Local + Global */}
      <section className="section-padding section-overlay divider-line">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn className="text-center">
            <span className="eyebrow">— LOCAL + GLOBAL</span>
            <h2 className="font-display font-semibold text-foreground mt-4" style={{ fontSize: "clamp(32px, 5vw, 52px)" }}>
              Rooted in Lahore, Serving the World
            </h2>
            <p className="font-body text-[17px] text-muted-foreground leading-relaxed mt-6 max-w-[700px] mx-auto">
              We understand the Lahore market — the chai shops, the salons, the real estate hustle. But we also work with startups in London, agencies in Dubai, and businesses across Pakistan. Remote-first, timezone-flexible, globally capable.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12">
              <div className="glass-card-alt p-8 text-center">
                <h3 className="font-display font-semibold text-xl text-foreground mb-3">🇵🇰 Local Lahore</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  In-person meetings available. Urdu support. Understanding of local market dynamics.
                </p>
              </div>
              <div className="glass-card-alt p-8 text-center">
                <h3 className="font-display font-semibold text-xl text-foreground mb-3">🌍 Global Remote</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  Zoom calls. WhatsApp updates. PayPal/bank payments. Global best practices.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding text-center" style={{ background: "var(--gradient-cta)" }}>
        <FadeIn>
          <h2 className="font-display font-bold text-foreground" style={{ fontSize: "clamp(36px, 6vw, 64px)" }}>
            Let's Work Together
          </h2>
          <Link to="/contact" className="btn-primary-cta mt-10 inline-flex">
            Book a Free Call <ArrowRight size={18} />
          </Link>
        </FadeIn>
      </section>
    </div>
  );
};

export default About;
