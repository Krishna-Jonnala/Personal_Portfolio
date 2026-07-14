import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { ExternalLink, CheckCircle2, Server, Eye, Database, ChevronDown, ChevronUp } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Modal from "../components/Modal";

// Swiper CSS
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// Project Images
import loginImg from "../assets/project/login.png";
import dashboardImg from "../assets/project/dashboard.png";
import doctorsImg from "../assets/project/doctors.png";
import billingImg from "../assets/project/billing.png";
import appointmentsImg from "../assets/project/appointments.png";
import bookingImg from "../assets/project/booking.svg";

export default function Projects() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const [showGallery, setShowGallery] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  const projectSlides = [
    { src: loginImg, alt: "Hospital Login Portal - Secure Authentication" },
    { src: dashboardImg, alt: "Admin Dashboard - Core Metrics Overview" },
    { src: doctorsImg, alt: "Doctor Management - Specialist Roster" },
    { src: billingImg, alt: "Billing Records - Financial Invoices List" },
    { src: appointmentsImg, alt: "Appointments List - Scheduled Queue" },
    { src: bookingImg, alt: "Book Appointment Form - Patient Scheduling" },
  ];

  const techStack = [
    "PHP (OOP)", "MySQL Relational DB", "XAMPP Server", "HTML5", "CSS3", "JavaScript (ES6)"
  ];

  const features = [
    "Secure Login Authentication",
    "Role-Based Access (Admin / Doctor / Patient)",
    "Doctor Roster Directory CRUD",
    "Patient Record Management",
    "Appointment Booking & Schedules",
    "Medical Billing & Invoice Tracking",
    "Relational Normalized Database Schemas",
    "Fully Responsive Web Layout"
  ];

  const handleSlideClick = (index) => {
    setModalIndex(index);
    setModalOpen(true);
  };

  return (
    <section id="projects" className="py-24 px-6 bg-secondary/30 relative" ref={sectionRef}>
      {/* Absolute glow background */}
      <div className="absolute right-10 top-10 w-[300px] h-[300px] bg-accentPurple/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="flex items-center gap-2 text-xs font-semibold text-accentPurple uppercase tracking-widest font-poppins mb-3"
          >
            <Server size={14} className="text-accentCyan" />
            <span>Featured Case Study</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-extrabold font-outfit tracking-tight text-white mb-4"
          >
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentPurple to-accentCyan">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-[4px] bg-gradient-to-r from-accentPurple to-accentCyan rounded-full mb-6"
          />
        </div>

        {/* Project Showcase Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="glass-panel p-8 md:p-10 rounded-3xl border border-white/5 relative overflow-hidden"
        >
          {/* Corner accent glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-accentCyan/5 blur-2xl rounded-full pointer-events-none" />

          {/* Active Title (Redirect Link) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <a
              href="http://localhost/hospital_dbms/index.php"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 text-2xl md:text-3xl font-bold font-outfit text-white hover:text-accentCyan transition-colors duration-300"
            >
              Hospital Management System
              <ExternalLink size={20} className="text-slate-500 group-hover:text-accentCyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
            </a>
            
            <span className="self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-slate-900 border border-white/5 text-[10px] font-bold text-accentPurple uppercase tracking-widest font-poppins">
              PHP & MySQL Stack
            </span>
          </div>

          <p className="text-slate-400 font-poppins text-sm md:text-base leading-relaxed mb-8">
            Developed a robust, role-based Hospital Management System with dedicated portals for Administrators, Doctors, and Patients. The application supports secure login authentication, doctor directory listings, patient registration, dynamic appointments scheduling, and invoice status tracking, all backed by a normalized relational database schema.
          </p>

          {/* Tech Stack Pills */}
          <h4 className="text-xs font-bold text-slate-300 font-poppins uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <Database size={12} className="text-accentCyan" /> Technology Architecture
          </h4>
          <div className="flex flex-wrap gap-2.5 mb-8">
            {techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-950/70 border border-white/5 text-slate-300 font-poppins hover:border-slate-800 transition duration-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Features Checklist */}
          <h4 className="text-xs font-bold text-slate-300 font-poppins uppercase tracking-wider mb-4">
            Core Engineering Deliverables
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-10">
            {features.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2.5">
                <CheckCircle2 size={16} className="text-accentCyan shrink-0" />
                <span className="text-xs text-slate-400 font-poppins">{feat}</span>
              </div>
            ))}
          </div>

          {/* CTAs Actions Panel */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5">
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              {/* Launch live application link */}
              <a
                href="http://localhost/hospital_dbms/index.php"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold rounded-xl bg-gradient-to-r from-accentPurple to-accentCyan text-white shadow-lg hover:shadow-glow hover:brightness-110 active:scale-95 transition-all duration-300 font-poppins cursor-pointer"
              >
                Launch Application
                <ExternalLink size={16} />
              </a>

              {/* Source code link */}
              <a
                href="https://github.com/Krishna-Jonnala"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold rounded-xl border border-slate-700 hover:border-slate-500 hover:bg-slate-950 text-slate-300 hover:text-white active:scale-95 transition duration-300 font-poppins"
              >
                <FaGithub size={16} />
                Source Code
              </a>
            </div>

            {/* Toggle Preview Button */}
            <button
              onClick={() => setShowGallery(!showGallery)}
              className={`w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold rounded-xl border transition duration-300 font-poppins active:scale-95 cursor-pointer ${
                showGallery
                  ? "bg-accentCyan/10 border-accentCyan/30 text-accentCyan"
                  : "border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white"
              }`}
            >
              <span>{showGallery ? "Hide Gallery" : "Preview Screenshots"}</span>
              {showGallery ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          {/* Collapsible Screen Carousel Drawer */}
          <AnimatePresence>
            {showGallery && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="overflow-hidden mt-8 pt-8 border-t border-white/5"
              >
                <div className="flex items-center gap-2 mb-4 bg-slate-950/40 px-4 py-2 rounded-xl border border-white/5 text-[11px] text-slate-400 font-poppins w-fit">
                  <Eye size={12} className="text-accentCyan animate-pulse" />
                  <span>Click any viewport screen to expand fullscreen view</span>
                </div>

                <Swiper
                  modules={[Pagination, Navigation, Autoplay]}
                  spaceBetween={20}
                  slidesPerView={1}
                  navigation
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 3500, disableOnInteraction: false }}
                  className="rounded-xl overflow-hidden shadow-2xl border border-white/5"
                >
                  {projectSlides.map((slide, index) => (
                    <SwiperSlide key={index}>
                      <div
                        onClick={() => handleSlideClick(index)}
                        className="cursor-pointer group relative overflow-hidden aspect-[16/10] bg-slate-950 flex items-center justify-center"
                      >
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <span className="px-5 py-2.5 rounded-xl bg-accentPurple text-white font-bold text-xs shadow-lg flex items-center gap-2">
                            <Eye size={14} />
                            Expand View
                          </span>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Screen Expand Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        images={projectSlides}
        activeIndex={modalIndex}
        setActiveIndex={setModalIndex}
      />
    </section>
  );
}
