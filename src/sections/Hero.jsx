import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Tilt from "react-parallax-tilt";
import { ArrowRight, Download } from "lucide-react";
import { FaReact, FaJava, FaGitAlt } from "react-icons/fa";
import { TbBrandCpp } from "react-icons/tb";
import { SiMysql } from "react-icons/si";
import avatarImg from "../assets/avatar.svg";

export default function Hero() {
  const handleScrollTo = (id) => {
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

  const floatingIcons = [
    { Icon: FaReact, color: "text-cyan-400", x: "-20%", y: "15%", delay: 0 },
    { Icon: FaJava, color: "text-orange-500", x: "85%", y: "10%", delay: 0.5 },
    { Icon: TbBrandCpp, color: "text-blue-500", x: "-10%", y: "75%", delay: 1 },
    { Icon: SiMysql, color: "text-amber-500", x: "80%", y: "70%", delay: 1.5 },
    { Icon: FaGitAlt, color: "text-red-500", x: "40%", y: "-15%", delay: 2 },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden px-6"
    >
      {/* Background Animated Gradient Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-accentPurple/10 rounded-full blur-[100px] animate-blob" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-accentCyan/10 rounded-full blur-[100px] animate-blob [animation-delay:3s]" />
      
      {/* Subtle Dot Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Content Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col text-center lg:text-left items-center lg:items-start"
        >
          {/* Greeting Tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="px-4 py-1.5 rounded-full bg-accentPurple/10 border border-accentPurple/25 text-accentPurple text-xs font-semibold uppercase tracking-wider mb-6 font-poppins"
          >
            Welcome to my brand space
          </motion.div>

          <h3 className="text-xl md:text-2xl text-slate-300 font-poppins mb-2">
            Hello, I'm
          </h3>
          
          <h1 className="text-4xl md:text-6xl font-extrabold font-outfit tracking-tight text-white mb-4 leading-none">
            Sri Naga Sai Krishna <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentPurple to-accentCyan">Jonnala</span>
          </h1>

          {/* Professional Static Subtitle */}
          <h2 className="text-xl md:text-2xl font-bold font-poppins text-slate-300 mb-6 flex items-center gap-2">
            <span className="text-accentCyan">&lt;</span>
            <span>B.Tech Computer Science Student & Full Stack Developer</span>
            <span className="text-accentCyan">/&gt;</span>
          </h2>

          <p className="text-slate-400 font-poppins text-base md:text-lg max-w-xl leading-relaxed mb-10">
            Passionate Computer Science student with a strong interest in full-stack development, software engineering, and database management. I enjoy building practical applications that solve real-world problems while continuously learning modern technologies.
          </p>

          {/* Call To Actions - Symmetrical Box Button Layout */}
          <div className="flex flex-col sm:flex-row items-center gap-6 mt-4 w-full sm:w-auto">
            <button
              onClick={() => handleScrollTo("projects")}
              className="w-full sm:w-auto min-w-[240px] flex items-center justify-center gap-3 px-10 py-4 text-base md:text-lg font-bold rounded-xl bg-gradient-to-r from-accentPurple to-accentCyan text-white shadow-lg hover:shadow-glow hover:scale-105 active:scale-95 transition-all duration-300 uppercase tracking-wider font-poppins cursor-pointer"
            >
              View Projects
              <ArrowRight size={18} />
            </button>
            <a
              href="/Resume.pdf"
              download
              className="w-full sm:w-auto min-w-[240px] flex items-center justify-center gap-3 px-10 py-4 text-base md:text-lg font-bold rounded-xl border-2 border-slate-800 hover:border-accentCyan bg-slate-950/40 text-slate-200 hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 uppercase tracking-wider font-poppins text-center cursor-pointer"
            >
              Download Resume
              <Download size={18} />
            </a>
          </div>
        </motion.div>

        {/* Right Graphic/Avatar Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Parallax Tilt Avatar Card */}
          <Tilt
            tiltMaxAngleX={12}
            tiltMaxAngleY={12}
            scale={1.03}
            transitionSpeed={1200}
            glareEnable={true}
            glareMaxOpacity={0.15}
            glareColor="#8B5CF6"
            glarePosition="all"
            glareBorderRadius="9999px"
          >
            <div className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] rounded-full p-[3px] bg-gradient-to-tr from-accentPurple via-pink-500 to-accentCyan shadow-cyanGlow flex items-center justify-center overflow-hidden">
              <div className="absolute inset-[3px] bg-slate-900 rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src={avatarImg}
                  alt="Sri Naga Sai Krishna Jonnala Avatar"
                  className="w-full h-full object-cover scale-105"
                  loading="eager"
                />
              </div>
            </div>
          </Tilt>
          {/* Floating tech icons badges around Avatar */}
          {floatingIcons.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <motion.div
                key={idx}
                style={{ left: item.x, top: item.y }}
                className={`absolute p-3 rounded-2xl glass-panel shadow-lg ${item.color} hidden sm:block`}
                animate={{
                  y: [0, -12, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: item.delay,
                }}
              >
                <Icon size={24} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
