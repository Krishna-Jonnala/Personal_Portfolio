import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";

export default function Education() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const educationHistory = [
    {
      degree: "B.Tech in Computer Science Engineering",
      institution: "SRM Institute of Science and Technology",
      period: "2024 - Present",
      grade: "CGPA: 9.56 / 10",
      description: "Focusing on advanced computing disciplines, software paradigms, operating systems, and relational database systems. Actively developing web applications and database software systems.",
      details: ["Data Structures", "Object-Oriented Programming (OOP)", "Database Management System (DBMS)", "Operating Systems"]
    },
    {
      degree: "Intermediate (Class XII)",
      institution: "Aditya Junior College",
      period: "2022 - 2024",
      grade: "Percentage: 92.7%",
      description: "Completed Intermediate education under the Board of Intermediate Education, focusing on analytical skills and problem-solving.",
      details: ["Mathematics", "Physics", "Chemistry"]
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Sri Chaitanya E.M School",
      period: "2021 - 2022",
      grade: "Percentage: 92.5%",
      description: "Completed secondary schooling under the Board of Secondary Education, establishing a solid foundation in mathematics and science.",
      details: ["General Science", "Foundational Algebra", "Computer Basics"]
    }
  ];

  return (
    <section id="education" className="py-24 px-6 bg-[#0F172A] relative" ref={containerRef}>
      {/* Background soft lighting */}
      <div className="absolute left-1/4 top-1/4 w-[300px] h-[300px] bg-accentCyan/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-extrabold font-outfit tracking-tight text-white mb-4"
          >
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentPurple to-accentCyan">Education</span>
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
            A chronological timeline of my academic background and major milestones.
          </motion.p>
        </div>

        {/* Timeline body */}
        <div className="relative mt-12">
          {/* Vertical Connecting line (desktop center, mobile left) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accentPurple via-accentCyan to-slate-800 -translate-x-[1px]" />

          <div className="flex flex-col gap-12">
            {educationHistory.map((edu, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row relative items-start md:items-center ${
                    isEven ? "md:justify-start" : "md:justify-end"
                  } w-full`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full bg-slate-950 border-4 border-accentPurple -translate-x-3 z-10 shadow-[0_0_10px_rgba(139,92,246,0.6)]" />

                  {/* Card Container */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: idx * 0.25 }}
                    className={`ml-10 md:ml-0 w-full md:w-[45%] glass-panel glass-panel-hover p-6 rounded-2xl border border-white/5 bg-slate-900/40 relative shadow-xl`}
                  >
                    {/* Corner glow */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-accentCyan/5 blur-md rounded-bl-3xl pointer-events-none" />

                    {/* Degree & Period header */}
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                      <h3 className="text-lg md:text-xl font-bold font-outfit text-white leading-tight">
                        {edu.degree}
                      </h3>
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 font-poppins whitespace-nowrap">
                        <Calendar size={12} className="text-accentCyan" />
                        <span>{edu.period}</span>
                      </div>
                    </div>

                    {/* Institution */}
                    <p className="text-sm font-semibold text-accentPurple font-poppins mb-4 flex items-center gap-1.5">
                      <GraduationCap size={16} />
                      {edu.institution}
                    </p>

                    {/* Grade indicator */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-accentCyan/10 border border-accentCyan/20 text-accentCyan text-xs font-semibold font-poppins mb-4">
                      <Award size={12} />
                      <span>{edu.grade}</span>
                    </div>

                    {/* Description */}
                    <p className="text-slate-400 font-poppins text-xs md:text-sm leading-relaxed mb-4">
                      {edu.description}
                    </p>

                    {/* Key learnings */}
                    {edu.details && (
                      <div className="mt-4 pt-4 border-t border-white/5">
                        <h4 className="text-[10px] font-bold text-slate-300 font-poppins uppercase tracking-wider mb-2 flex items-center gap-1">
                          <BookOpen size={10} className="text-accentPurple" /> Core Focus
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {edu.details.map((course, cIdx) => (
                            <span
                              key={cIdx}
                              className="px-2 py-0.5 rounded text-[10px] bg-slate-950 text-slate-400 font-poppins font-medium border border-white/5"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
