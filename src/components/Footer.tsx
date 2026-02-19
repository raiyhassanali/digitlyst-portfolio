import { Link } from "react-router-dom";
import { ArrowRight, Linkedin, Instagram, Twitter, Github, Mail, MessageCircle, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[hsla(216,50%,7%,0.95)] border-t border-foreground/10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-20 pt-20 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="font-display font-bold text-2xl text-foreground">DIGITLYST</Link>
            <p className="font-body text-[15px] text-muted-foreground leading-7 mt-5">
              Fast, AI-powered web development for growth-focused businesses.
            </p>
            <div className="flex items-center gap-5 mt-8">
              {[Linkedin, Instagram, Twitter, Github].map((Icon, i) => (
                <a key={i} href="#" className="text-foreground/80 hover:text-primary transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-foreground text-sm uppercase tracking-wider mb-6">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {["Home", "Work", "Services", "About", "Contact"].map((link) => (
                <Link
                  key={link}
                  to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                  className="font-body text-[15px] text-foreground/80 hover:text-primary transition-colors leading-relaxed"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-foreground text-sm uppercase tracking-wider mb-6">Services</h4>
            <div className="flex flex-col gap-3">
              {["Website Development", "AI Integration", "E-Commerce", "SEO Optimization", "Maintenance & Support"].map((s) => (
                <span key={s} className="font-body text-[15px] text-foreground/80 leading-relaxed">{s}</span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-foreground text-sm uppercase tracking-wider mb-6">Get in Touch</h4>
            <div className="flex flex-col gap-4">
              <a href="mailto:hello@digitlyst.com" className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors text-[15px]">
                <Mail size={16} className="text-primary" /> hello@digitlyst.com
              </a>
              <a href="https://wa.me/923001234567" className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors text-[15px]">
                <MessageCircle size={16} className="text-primary" /> +92 300 1234567
              </a>
              <span className="flex items-center gap-3 text-foreground/80 text-[15px]">
                <MapPin size={16} className="text-primary" /> Lahore, Pakistan
              </span>
            </div>
            <Link to="/contact" className="btn-primary-cta !py-3 !px-8 !text-[13px] mt-6 inline-flex">
              Book a Call <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-foreground/10 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-[13px] text-dim">© 2025 DIGITLYST. All rights reserved. Built with precision.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="font-body text-[13px] text-dim hover:text-primary transition-colors">Privacy Policy</a>
            <span className="text-dim">·</span>
            <a href="#" className="font-body text-[13px] text-dim hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
