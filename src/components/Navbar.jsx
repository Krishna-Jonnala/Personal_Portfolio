import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Award, FolderGit2, Mail, GraduationCap, Code2, User, Home } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", id: "home", icon: Home },
  { label: "About", id: "about", icon: User },
  { label: "Skills", id: "skills", icon: Code2 },
  { label: "Projects", id: "projects", icon: FolderGit2 },
  { label: "Education", id: "education", icon: GraduationCap },
  { label: "Certificates", id: "certificates", icon: Award },
  { label: "Contact", id: "contact", icon: Mail },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Track scrolling for background change
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -50% 0px", // Trigger when section occupies the center of the viewport
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    NAV_ITEMS.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Navbar height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0F172A]/85 backdrop-blur-md border-b border-white/5 py-4 shadow-lg shadow-black/10"
            : "bg-transparent py-6 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="group flex items-center gap-1 font-outfit text-2xl font-bold tracking-widest text-white transition cursor-pointer"
          >
            <span className="text-accentPurple group-hover:text-accentCyan transition duration-300">&lt;</span>
            <span className="text-white">SJK</span>
            <span className="text-accentCyan group-hover:text-accentPurple transition duration-300">/&gt;</span>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`relative text-sm font-medium tracking-wide uppercase transition font-poppins duration-300 py-1 ${
                      activeSection === item.id
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    {item.label}
                    {activeSection === item.id && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accentPurple to-accentCyan rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="flex items-center gap-4 border-l border-slate-800 pl-6">
              <a
                href="/Resume.pdf"
                download
                className="flex items-center justify-center text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white px-5 py-2.5 border border-white/5 hover:border-accentCyan bg-slate-950/40 rounded-xl transition-all duration-300"
              >
                Resume
              </a>
              <button
                onClick={() => handleNavClick("contact")}
                className="flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl bg-gradient-to-r from-accentPurple to-accentCyan text-white shadow-lg hover:shadow-glow hover:scale-105 active:scale-95 transition duration-300 cursor-pointer"
              >
                Hire Me
                <ArrowUpRight size={14} />
              </button>
            </div>
          </nav>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-slate-300 hover:text-white transition cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 lg:hidden bg-slate-950/80 backdrop-blur-lg flex flex-col justify-center"
          >
            <div className="max-w-md w-full mx-auto px-8 flex flex-col gap-8">
              <ul className="flex flex-col gap-6 text-center">
                {NAV_ITEMS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`flex items-center justify-center gap-3 text-lg font-semibold tracking-wide uppercase py-2 border-b border-white/5 font-poppins transition duration-300 ${
                          activeSection === item.id
                            ? "text-transparent bg-clip-text bg-gradient-to-r from-accentPurple to-accentCyan"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        <Icon size={18} className={activeSection === item.id ? "text-accentPurple" : "text-slate-400"} />
                        {item.label}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_ITEMS.length * 0.05 }}
                className="flex flex-col gap-4 mt-4 w-full"
              >
                <a
                  href="/Resume.pdf"
                  download
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 text-center py-3.5 text-sm font-extrabold uppercase tracking-wider border border-white/10 hover:border-accentCyan bg-slate-950/40 rounded-xl text-slate-300 hover:text-white transition-all duration-300"
                >
                  Download Resume
                </a>
                <button
                  onClick={() => handleNavClick("contact")}
                  className="flex items-center justify-center gap-2 py-3.5 text-sm font-extrabold uppercase tracking-wider rounded-xl bg-gradient-to-r from-accentPurple to-accentCyan text-white shadow-lg hover:shadow-glow hover:scale-105 active:scale-95 transition duration-300 cursor-pointer"
                >
                  Hire Me
                  <ArrowUpRight size={16} />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
