import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaPhp, FaDatabase, FaGitAlt, FaGithub, FaTerminal, FaCode, FaServer } from "react-icons/fa";
import { TbBrandCpp, TbBrandVscode } from "react-icons/tb";
import { SiC, SiMysql, SiXampp, SiLeetcode, SiHackerrank } from "react-icons/si";

export default function Skills() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const skillGroups = [
    {
      title: "Programming",
      color: "border-purple-500/20 shadow-purple-500/5",
      skills: [
        { name: "C", icon: SiC, color: "text-blue-500" },
        { name: "C++", icon: TbBrandCpp, color: "text-cyan-500" },
        { name: "Java", icon: FaJava, color: "text-orange-500" },
        { name: "Python", icon: FaPython, color: "text-yellow-400" },
      ]
    },
    {
      title: "Web Development",
      color: "border-cyan-500/20 shadow-cyan-500/5",
      skills: [
        { name: "HTML", icon: FaHtml5, color: "text-orange-600" },
        { name: "CSS", icon: FaCss3Alt, color: "text-blue-500" },
        { name: "PHP", icon: FaPhp, color: "text-indigo-400" },
      ]
    },
    {
      title: "Database Management",
      color: "border-blue-500/20 shadow-blue-500/5",
      skills: [
        { name: "MySQL", icon: SiMysql, color: "text-amber-500" },
        { name: "Schema Design", icon: FaDatabase, color: "text-emerald-400" },
      ]
    },
    {
      title: "Core Subjects",
      color: "border-pink-500/20 shadow-pink-500/5",
      skills: [
        { name: "DBMS", icon: FaServer, color: "text-purple-400" },
        { name: "Operating Systems", icon: FaTerminal, color: "text-slate-400" },
        { name: "OOP Concepts", icon: FaCode, color: "text-pink-400" },
        { name: "Data Structures", icon: FaDatabase, color: "text-sky-400" },
      ]
    },
    {
      title: "Tools & Platforms",
      color: "border-teal-500/20 shadow-teal-500/5",
      skills: [
        { name: "Git", icon: FaGitAlt, color: "text-red-500" },
        { name: "GitHub", icon: FaGithub, color: "text-slate-100" },
        { name: "VS Code", icon: TbBrandVscode, color: "text-blue-500" },
        { name: "XAMPP", icon: SiXampp, color: "text-orange-500" },
        { name: "LeetCode", icon: SiLeetcode, color: "text-amber-500" },
        { name: "HackerRank", icon: SiHackerrank, color: "text-green-500" },
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100
      }
    }
  };

  return (
    <section id="skills" className="py-24 px-6 bg-[#0F172A] relative" ref={sectionRef}>
      {/* Dynamic Ambient Background Glow */}
      <div className="absolute left-0 bottom-0 w-[350px] h-[350px] bg-accentPurple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-extrabold font-outfit tracking-tight text-white mb-4"
          >
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentPurple to-accentCyan">Skills</span>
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
            My engineering skillset categorised by fields. Hover over the cards to highlight specific competencies.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillGroups.map((group, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className={`glass-panel glass-panel-hover p-8 rounded-2xl border ${group.color} flex flex-col justify-between`}
            >
              <div>
                <h3 className="text-xl font-bold font-outfit text-white mb-5 tracking-wide border-b border-white/5 pb-3">
                  {group.title}
                </h3>

                {/* Skill Chips List */}
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill, sIdx) => {
                    const Icon = skill.icon;
                    return (
                      <div
                        key={sIdx}
                        className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/50 border border-white/5 hover:border-slate-700 hover:bg-slate-950/70 transition-all duration-300 group/chip cursor-default"
                      >
                        <Icon className={`text-xl transition-transform duration-300 group-hover/chip:scale-125 ${skill.color}`} />
                        <span className="text-sm font-semibold text-slate-300 font-poppins group-hover/chip:text-white transition-colors">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Graphic highlights inside card */}
              <div className="mt-8 flex items-center justify-between text-xs text-slate-500 font-poppins">
                <span>VERIFIED SKILL</span>
                <span className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-accentCyan/40 animate-pulse" />
                  <span className="w-2 h-2 rounded-full bg-accentPurple/40 animate-pulse" />
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
