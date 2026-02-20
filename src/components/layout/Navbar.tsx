import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "@/components/ui/Logo";
import { NAV_LINKS } from "@/constants";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[10000] transition-all duration-500 ${scrolled
          ? "bg-[hsla(216,50%,7%,0.95)] backdrop-blur-[20px] border-b border-foreground/10 shadow-[0_4px_24px_rgba(0,0,0,0.3)]"
          : "bg-transparent border-b border-transparent"
          }`}
      >
        <div className="max-w-[1600px] mx-auto flex items-center justify-between h-20 md:h-20 px-6 md:px-20">
          <Link to="/" className="w-48 hover:opacity-80 transition-opacity">
            <Logo />
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-body font-medium text-sm tracking-wider transition-colors duration-300 ${location.pathname === link.path
                  ? "text-primary border-b-2 border-primary pb-1"
                  : "text-foreground/80 hover:text-primary"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href="https://wa.me/923707797918"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-cta !py-3 !px-7 !text-sm"
            >
              Get Free Audit <ArrowRight size={16} />
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-foreground z-[10001]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-[hsla(216,50%,7%,0.98)] flex flex-col items-center justify-center gap-8"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={link.path}
                  className={`font-display font-semibold text-4xl md:text-5xl transition-colors ${location.pathname === link.path ? "text-primary" : "text-foreground hover:text-primary"
                    }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <a href="https://wa.me/923707797918" target="_blank" rel="noopener noreferrer" className="btn-primary-cta mt-4">
                Get Free Audit <ArrowRight size={20} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
