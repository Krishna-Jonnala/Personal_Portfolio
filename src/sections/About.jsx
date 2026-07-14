import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Cpu, Database, Laptop, Lightbulb } from "lucide-react";
import CountUp from "react-countup";

const CountUpComponent = CountUp && (CountUp.default || CountUp);

export default function About() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const stats = [
    { label: "B.Tech Year", value: 3, suffix: "rd", desc: "Computer Science" },
    { label: "CGPA Score", value: 9.56, decimals: 2, desc: "Academic Standing" },
    { label: "Completed Projects", value: 8, suffix: "+", desc: "Full Stack & Core" },
    { label: "Algorithm Solved", value: 300, suffix: "+", desc: "LeetCode & HackerRank" },
  ];

  const focusAreas = [
    {
      title: "Web Development",
      icon: Laptop,
      color: "from-blue-500 to-cyan-500",
      bgGlow: "rgba(6, 182, 212, 0.1)",
      desc: "Creating full-stack applications with modular React 19 frontends and secure database/server backends (PHP, MySQL, Node.js)."
    },
    {
      title: "Software Development",
      icon: Cpu,
      color: "from-accentPurple to-pink-500",
      bgGlow: "rgba(139, 92, 246, 0.1)",
      desc: "Writing clean, object-oriented code in Java and C++, focusing on design patterns, algorithms, and modular software architectures."
    },
    {
      title: "Database Systems",
      icon: Database,
      color: "from-cyan-500 to-indigo-500",
      bgGlow: "rgba(6, 182, 212, 0.1)",
      desc: "Designing normalized relational databases in MySQL. Optimizing queries, schema relationships, and managing data integrity."
    },
    {
      title: "Problem Solving",
      icon: Lightbulb,
      color: "from-pink-500 to-red-500",
      bgGlow: "rgba(236, 72, 153, 0.1)",
      desc: "Practicing DSA concepts regularly on platforms like LeetCode and HackerRank to build optimized, performant algorithm solutions."
    }
  ];

  return (
    <section id="about" className="py-24 px-6 bg-secondary/30 relative" ref={containerRef}>
      {/* Decorative gradient blur background */}
      <div className="absolute right-0 top-1/3 w-[400px] h-[400px] bg-accentCyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-extrabold font-outfit tracking-tight text-white mb-4"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentPurple to-accentCyan">Me</span>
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
            I am a B.Tech Computer Science and Engineering student driven by coding standards, database optimization, and modern web frameworks.
          </motion.p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Academic context & stats */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="glass-panel p-8 rounded-2xl relative overflow-hidden flex flex-col gap-8"
            >
              {/* Corner Accent Glow */}
              <div className="absolute -top-10 -left-10 w-24 h-24 bg-accentPurple/10 blur-xl rounded-full" />
              
              <div>
                <div className="flex items-center gap-3 mb-2.5">
                  <GraduationCap className="text-accentPurple" size={28} />
                  <h3 className="text-2xl font-bold font-outfit text-white">Academic Status</h3>
                </div>
                <p className="text-slate-300 font-poppins text-sm md:text-base leading-relaxed">
                  Currently pursuing a <strong>B.Tech in Computer Science Engineering</strong> at <strong>SRM Institute of Science and Technology</strong>.
                </p>
              </div>

              {/* Developer JSON Terminal Window */}
              <div className="rounded-xl bg-slate-950 border border-white/5 overflow-hidden text-left font-mono shadow-2xl">
                {/* Header bar */}
                <div className="bg-slate-900/60 px-5 py-3 border-b border-white/5 flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs text-slate-500 font-medium">student.json</span>
                </div>
                {/* Code Body */}
                <div className="p-6 md:p-8 text-sm md:text-base leading-loose text-slate-300 select-none font-semibold">
                  <div className="mb-2"><span className="text-pink-400">"institution"</span>: <span className="text-emerald-400">"SRM Institute of Science & Tech"</span>,</div>
                  <div className="mb-2"><span className="text-pink-400">"major"</span>: <span className="text-emerald-400">"Computer Science (CSE)"</span>,</div>
                  <div className="mb-2"><span className="text-pink-400">"currentYear"</span>: <span className="text-amber-400">3</span>,</div>
                  <div className="mb-2"><span className="text-pink-400">"cgpa"</span>: <span className="text-cyan-400">9.56</span>,</div>
                  <div className="mb-1"><span className="text-pink-400">"coreInterests"</span>: [</div>
                  <div className="pl-8 mb-1"><span className="text-emerald-400">"Web_Development"</span>,</div>
                  <div className="pl-8"><span className="text-emerald-400">"Database_Systems"</span></div>
                  <div>]</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-accentCyan animate-pulse" />
                <span className="text-xs font-semibold text-accentCyan uppercase tracking-widest font-poppins">
                  Academic Focus & Development
                </span>
              </div>
            </motion.div>

            {/* Counter stats cards grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + idx * 0.1, duration: 0.6 }}
                  className="glass-panel p-6 rounded-2xl text-center flex flex-col items-center justify-center border border-white/5 bg-white/5 hover:border-white/10 transition-all duration-300 hover:scale-[1.02]"
                >
                  <span className="text-3xl md:text-4xl font-extrabold font-outfit text-transparent bg-clip-text bg-gradient-to-r from-accentPurple to-accentCyan">
                    {isInView ? (
                      <CountUpComponent
                        start={0}
                        end={stat.value}
                        duration={3}
                        decimals={stat.decimals || 0}
                        suffix={stat.suffix || ""}
                      />
                    ) : (
                      "0"
                    )}
                  </span>
                  <span className="text-sm font-bold text-slate-300 mt-2.5 font-poppins uppercase tracking-wider">{stat.label}</span>
                  <span className="text-xs text-slate-500 font-poppins mt-1">{stat.desc}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Focus Areas / Timeline style */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <h3 className="text-xl md:text-2xl font-bold font-outfit text-white mb-2 self-start lg:self-auto pl-2">
              My Tech Interests & Focus
            </h3>
            
            <div className="flex flex-col gap-6">
              {focusAreas.map((area, idx) => {
                const Icon = area.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + idx * 0.15, duration: 0.7 }}
                    className="glass-panel glass-panel-hover p-8 rounded-2xl flex flex-col sm:flex-row gap-6 items-start relative group overflow-hidden transition-all duration-300 hover:scale-[1.01]"
                  >
                    {/* Background Soft Glow */}
                    <div
                      className="absolute inset-0 transition-opacity opacity-0 group-hover:opacity-100 duration-500"
                      style={{ background: `radial-gradient(circle at 10% 20%, ${area.bgGlow} 0%, transparent 60%)` }}
                    />

                    {/* Glowing Icon Container */}
                    <div className={`p-4 rounded-xl bg-gradient-to-tr ${area.color} text-white shadow-lg shrink-0`}>
                      <Icon size={24} />
                    </div>

                    <div className="flex-1 relative z-10">
                      <h4 className="text-xl font-bold font-outfit text-white mb-2.5 group-hover:text-accentCyan transition-colors">
                        {area.title}
                      </h4>
                      <p className="text-slate-400 font-poppins text-sm md:text-base leading-relaxed">
                        {area.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
