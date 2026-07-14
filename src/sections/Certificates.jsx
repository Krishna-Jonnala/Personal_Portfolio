import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, ShieldCheck, ExternalLink, Calendar } from "lucide-react";
import { FaJava, FaDatabase, FaCode } from "react-icons/fa";
import { SiGooglecloud, SiHackerrank } from "react-icons/si";

export default function Certificates() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const certificatesList = [
    {
      title: "Programming in Java (Elite + Silver)",
      issuer: "NPTEL Swayam (IIT Kharagpur)",
      date: "Oct 2024",
      icon: FaJava,
      color: "text-orange-500 bg-orange-500/10 border-orange-500/25 shadow-orange-500/5",
      verifyUrl: "/certificates/Programming_In_Java_NPTEL.pdf",
      skills: ["Java OOP", "Multithreading", "Applets", "Exception Handling"]
    },
    {
      title: "Database Management System",
      issuer: "NPTEL Swayam (IIT Madras)",
      date: "Apr 2024",
      icon: FaDatabase,
      color: "text-cyan-500 bg-cyan-500/10 border-cyan-500/25 shadow-cyan-500/5",
      verifyUrl: "/certificates/DBMS_NPTEL.pdf",
      skills: ["SQL", "Relational Algebra", "Normalization", "Concurrency Control"]
    },
    {
      title: "Fundamentals of Object-Oriented Programming",
      issuer: "NPTEL Swayam",
      date: "Nov 2023",
      icon: FaCode,
      color: "text-purple-500 bg-purple-500/10 border-purple-500/25 shadow-purple-500/5",
      verifyUrl: "/certificates/Fundamentals_Of_OOP_NPTEL.pdf",
      skills: ["Inheritance", "Polymorphism", "Abstraction", "Encapsulation"]
    },
    {
      title: "Innovating with Google Cloud AI",
      issuer: "Google Cloud SkillUp | Simplilearn",
      date: "Oct 2025",
      icon: SiGooglecloud,
      color: "text-blue-500 bg-blue-500/10 border-blue-500/25 shadow-blue-500/5",
      verifyUrl: "/certificates/Google_Cloud_Certificate.pdf",
      skills: ["Generative AI", "Large Language Models", "Responsible AI Principles"]
    },
    {
      title: "Java Course – Mastering the Fundamentals",
      issuer: "Scaler Topics",
      date: "Oct 2025",
      icon: ShieldCheck,
      color: "text-red-500 bg-red-500/10 border-red-500/25 shadow-red-500/5",
      verifyUrl: "/certificates/Scaler_Certificate.pdf",
      skills: ["Java Collections", "OOP Concepts", "Algorithms & Arrays"]
    },
    {
      title: "Java (Basic) Skill Certification",
      issuer: "HackerRank",
      date: "Oct 2025",
      icon: SiHackerrank,
      color: "text-green-500 bg-green-500/10 border-green-500/25 shadow-green-500/5",
      verifyUrl: "/certificates/HackerRank_Java_Basic.pdf",
      skills: ["Java Basics", "Array Syntax", "Conditionals & Logic"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 120
      }
    }
  };

  return (
    <section id="certificates" className="py-24 px-6 bg-secondary/30 relative" ref={sectionRef}>
      {/* Decorative Glow elements */}
      <div className="absolute right-0 top-1/2 w-[350px] h-[350px] bg-accentPurple/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-extrabold font-outfit tracking-tight text-white mb-4"
          >
            Licenses & <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentPurple to-accentCyan">Certificates</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-[4px] bg-gradient-to-r from-accentPurple to-accentCyan rounded-full mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 0.7, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-slate-300 font-poppins max-w-2xl text-base md:text-lg"
          >
            Professional credentials validating my technical knowledge in backend engineering, software design, and database systems.
          </motion.p>
        </div>

        {/* Certificate Roster Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {certificatesList.map((cert, idx) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className={`glass-panel glass-panel-hover p-8 rounded-2xl border flex flex-col justify-between ${cert.color} relative overflow-hidden transition-all duration-300 hover:scale-[1.02]`}
              >
                {/* Visual Glow Circle inside card */}
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-white/5 rounded-full blur-lg pointer-events-none" />

                <div>
                  {/* Card Header (Icon & Date) */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`p-3 rounded-xl border bg-slate-950/45`}>
                      <Icon size={24} />
                    </div>
                    <div className="flex items-center gap-1 text-xs font-semibold text-slate-500 font-poppins">
                      <Calendar size={12} className="text-accentCyan" />
                      <span>{cert.date}</span>
                    </div>
                  </div>

                  {/* Title & Issuer */}
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/title inline-flex items-center gap-1.5 hover:text-accentCyan transition-colors duration-300 mb-2.5"
                  >
                    <h3 className="text-lg font-bold font-outfit text-white group-hover/title:underline decoration-accentCyan decoration-2 leading-snug">
                      {cert.title}
                    </h3>
                    <ExternalLink size={16} className="text-slate-500 shrink-0 group-hover/title:text-accentCyan transition-colors duration-300" />
                  </a>
                  
                  <p className="text-sm font-medium text-slate-400 font-poppins mb-5">
                    Issued by: {cert.issuer}
                  </p>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {cert.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3 py-1 rounded text-xs bg-slate-900/60 text-slate-300 font-poppins border border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Validation CTA links */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-accentCyan uppercase tracking-widest font-poppins">
                    <ShieldCheck size={14} className="text-emerald-400" />
                    <span>Verified Certificate</span>
                  </div>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg border border-slate-800 hover:border-slate-500 hover:bg-white/5 text-slate-400 hover:text-white transition duration-300"
                    title="View certificate PDF"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
