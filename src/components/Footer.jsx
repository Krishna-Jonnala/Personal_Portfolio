import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Code } from "lucide-react";
import { SiHackerrank, SiLeetcode } from "react-icons/si";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", checkScrollTop);
    return () => window.removeEventListener("scroll", checkScrollTop);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleNavClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/krishna-jonnala/",
      icon: FaLinkedin,
      color: "hover:text-blue-400 hover:border-blue-400/30"
    },
    {
      name: "GitHub",
      url: "https://github.com/Krishna-Jonnala",
      icon: FaGithub,
      color: "hover:text-slate-300 hover:border-slate-300/30"
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/rt54eSLslG/",
      icon: SiLeetcode,
      color: "hover:text-amber-500 hover:border-amber-500/30"
    },
    {
      name: "HackerRank",
      url: "https://www.hackerrank.com/profile/sj9456",
      icon: SiHackerrank,
      color: "hover:text-green-500 hover:border-green-500/30"
    }
  ];

  const quickLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Education", id: "education" },
    { label: "Certificates", id: "certificates" },
    { label: "Contact", id: "contact" }
  ];

  return (
    <footer className="relative mt-20 border-t border-white/5 bg-slate-950/60 py-12 px-6">
      {/* Glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-20 bg-accentPurple/5 blur-3xl rounded-full" />
      
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-8 md:flex-row">
        
        {/* Logo and Tagline */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
            className="font-outfit text-xl font-bold tracking-widest text-white hover:opacity-85 transition"
          >
            &lt;<span className="text-accentPurple">SJK</span>/&gt;
          </a>
          <p className="text-xs text-slate-500 font-poppins">
            Sri Naga Sai Krishna Jonnala. B.Tech Computer Science student.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-6">
          {quickLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className="text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-white transition duration-300 font-poppins"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Dividor & Copyright */}
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-poppins">
        <p>&copy; {new Date().getFullYear()} Sri Naga Sai Krishna Jonnala. All rights reserved.</p>
        <p>Built with React, Vite, Tailwind CSS, & Framer Motion.</p>
      </div>

      {/* Back To Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-40 p-3 rounded-full bg-gradient-to-r from-accentPurple to-accentCyan text-white shadow-lg hover:shadow-glow hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer border border-white/10"
            aria-label="Back to top"
          >
            <ArrowUp size={20} className="animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
