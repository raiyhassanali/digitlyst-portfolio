import { ArrowRight, MessageSquare, Phone, Mail, MapPin, ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import FadeIn from "@/components/common/FadeIn";

const contactMethods = [
  { icon: Mail, title: "Email Us", value: "raihassan63991@gmail.com", action: "mailto:raihassan63991@gmail.com" },
  { icon: MessageSquare, title: "WhatsApp", value: "03707797918", action: "https://wa.me/923707797918" },
  { icon: MapPin, title: "Location", value: "Lahore, Pakistan\n(Remote-first, in-person meetings available)", action: null },
];

const faqs = [
  { q: "How long does a typical project take?", a: "Most 5-page websites are delivered in 3-5 days. Complex projects take 1-2 weeks." },
  { q: "Do you offer refunds?", a: "We offer revisions until you're satisfied. If we can't deliver what was agreed, we refund 100%." },
  { q: "What if I need changes after launch?", a: "First 30 days: unlimited minor tweaks are free. After that, retainers start at PKR 8,000/month." },
  { q: "Can I see a demo before committing?", a: "Message us on WhatsApp and we'll show you relevant examples from our portfolio and discuss your needs." },
];

const Contact = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "", budget: "" });

  return (
    <div>
      {/* Hero */}
      <section className="pt-48 pb-16 px-6 md:px-20 max-w-[1600px] mx-auto">
        <FadeIn>
          <span className="eyebrow">— GET IN TOUCH</span>
          <h1 className="font-display font-bold text-foreground leading-tight mt-4 text-shadow-hero" style={{ fontSize: "clamp(48px, 8vw, 90px)" }}>
            Let's Build Something<br /><span className="text-gradient">Great Together</span>
          </h1>
          <p className="font-body text-lg text-muted-foreground leading-relaxed mt-6 max-w-[600px]">
            Send us a message on WhatsApp or through the form below. We respond within 2 hours during business hours.
          </p>
        </FadeIn>
      </section>

      {/* Form + Contact Methods */}
      <section className="px-6 md:px-20 pb-32 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16">
          {/* Form */}
          <FadeIn direction="left">
            <div className="glass-card p-8 md:p-10">
              <h2 className="font-display font-semibold text-2xl text-foreground mb-8">Send Us a Message</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you! We'll be in touch within 2 hours.");
                }}
                className="space-y-6"
              >
                <div>
                  <label className="font-body font-medium text-sm text-foreground mb-2 block">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-secondary/50 border border-foreground/10 rounded-lg px-4 py-3 font-body text-foreground placeholder:text-dim focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="font-body font-medium text-sm text-foreground mb-2 block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-secondary/50 border border-foreground/10 rounded-lg px-4 py-3 font-body text-foreground placeholder:text-dim focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="font-body font-medium text-sm text-foreground mb-2 block">Budget Range</label>
                  <select
                    value={formState.budget}
                    onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                    className="w-full bg-secondary/50 border border-foreground/10 rounded-lg px-4 py-3 font-body text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                  >
                    <option value="">Select a range</option>
                    <option value="25k-55k">PKR 25,000 - 55,000</option>
                    <option value="55k-85k">PKR 55,000 - 85,000</option>
                    <option value="85k+">PKR 85,000+</option>
                    <option value="discuss">Let's discuss</option>
                  </select>
                </div>
                <div>
                  <label className="font-body font-medium text-sm text-foreground mb-2 block">Tell Us About Your Project</label>
                  <textarea
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-secondary/50 border border-foreground/10 rounded-lg px-4 py-3 font-body text-foreground placeholder:text-dim focus:outline-none focus:border-primary/50 transition-colors resize-none"
                    placeholder="What kind of website do you need? Any specific features?"
                  />
                </div>
                <button type="submit" className="btn-primary-cta w-full justify-center">
                  Send Message <ArrowRight size={18} />
                </button>
              </form>
            </div>
          </FadeIn>

          {/* Contact Methods + CTA */}
          <FadeIn direction="right">
            <div className="space-y-8">
              <div>
                <h2 className="font-display font-semibold text-2xl text-foreground mb-2">Message Us on WhatsApp</h2>
                <p className="font-body text-[15px] text-muted-foreground mb-6">
                  Get a response in minutes. We're ready to discuss your project.
                </p>
                <a
                  href="https://wa.me/923707797918"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-cta inline-flex"
                >
                  Contact Us on WhatsApp <ArrowRight size={18} />
                </a>
              </div>

              <div className="border-t border-foreground/10 pt-8 space-y-6">
                {contactMethods.map((m) => (
                  <div key={m.title} className="glass-card-alt p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
                      <m.icon size={22} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground">{m.title}</h3>
                      {m.action ? (
                        <a href={m.action} className="font-body text-sm text-primary hover:text-cyan-subtle transition-colors mt-1 block whitespace-pre-line">
                          {m.value}
                        </a>
                      ) : (
                        <p className="font-body text-sm text-muted-foreground mt-1 whitespace-pre-line">{m.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding section-overlay divider-line">
        <div className="max-w-[900px] mx-auto">
          <FadeIn className="text-center mb-12">
            <h2 className="font-display font-semibold text-foreground text-3xl">Common Questions</h2>
          </FadeIn>
          {faqs.map((faq, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="border-b border-foreground/10 py-6">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between text-left group"
                >
                  <span className="font-display font-semibold text-lg text-foreground group-hover:text-primary transition-colors">{faq.q}</span>
                  <ChevronDown size={20} className={`text-dim shrink-0 ml-4 transition-transform duration-300 ${openFaq === i ? "rotate-180 text-primary" : ""}`} />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === i ? "auto" : 0, opacity: openFaq === i ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="font-body text-[15px] text-muted-foreground leading-relaxed mt-4">{faq.a}</p>
                </motion.div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Contact;
