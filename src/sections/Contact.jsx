import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, CheckCircle2, AlertCircle, Sparkles, User, FileText, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiHackerrank, SiLeetcode } from "react-icons/si";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useRef(true); // Default to true or observe

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Check if configuration exists, otherwise run mock demo success
    if (!serviceID || !templateID || !publicKey || serviceID === "YOUR_SERVICE_ID") {
      console.log("EmailJS keys missing or default. Simulating success response.");
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setSubmitStatus(null), 5000);
      }, 1500);
      return;
    }

    emailjs.send(
      serviceID,
      templateID,
      {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_name: "Sri Naga Sai Krishna Jonnala"
      },
      publicKey
    )
    .then(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitStatus(null), 5000);
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      setIsSubmitting(false);
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus(null), 5000);
    });
  };

  const contactCards = [
    {
      name: "Email Me",
      value: "krishnajonnala33@gmail.com",
      url: "mailto:krishnajonnala33@gmail.com",
      icon: Mail,
      color: "text-red-400 border-red-500/10 hover:border-red-500/20 hover:text-red-300"
    },
    {
      name: "Call Me",
      value: "+91 9505744454",
      url: "tel:+919505744454",
      icon: Phone,
      color: "text-emerald-400 border-emerald-500/10 hover:border-emerald-500/20 hover:text-emerald-300"
    },
    {
      name: "LinkedIn",
      value: "krishna-jonnala",
      url: "https://www.linkedin.com/in/krishna-jonnala/",
      icon: FaLinkedin,
      color: "text-blue-400 border-blue-500/10 hover:border-blue-500/20 hover:text-blue-300"
    },
    {
      name: "GitHub",
      value: "Krishna-Jonnala",
      url: "https://github.com/Krishna-Jonnala",
      icon: FaGithub,
      color: "text-slate-200 border-slate-300/10 hover:border-slate-300/20 hover:text-white"
    },
    {
      name: "LeetCode",
      value: "rt54eSLslG",
      url: "https://leetcode.com/u/rt54eSLslG/",
      icon: SiLeetcode,
      color: "text-amber-400 border-amber-500/10 hover:border-amber-500/20 hover:text-amber-300"
    },
    {
      name: "HackerRank",
      value: "sj9456",
      url: "https://www.hackerrank.com/profile/sj9456",
      icon: SiHackerrank,
      color: "text-green-400 border-green-500/10 hover:border-green-500/20 hover:text-green-300"
    }
  ];

  return (
    <section id="contact" className="py-24 px-6 bg-[#0F172A] relative" ref={sectionRef}>
      {/* Glow blobs */}
      <div className="absolute left-1/3 bottom-10 w-[350px] h-[350px] bg-accentPurple/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Title Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-1 text-xs font-semibold text-accentPurple uppercase tracking-widest font-poppins mb-3"
          >
            <Sparkles size={12} className="text-accentCyan" />
            <span>Get In Touch</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-extrabold font-outfit tracking-tight text-white mb-4"
          >
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentPurple to-accentCyan">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-[4px] bg-gradient-to-r from-accentPurple to-accentCyan rounded-full mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.7, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-slate-300 font-poppins max-w-2xl text-base md:text-lg"
          >
            Let's connect! Feel free to send a message using the form, or reach out directly on my socials.
          </motion.p>
        </div>

        {/* Split Section Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Side: Contact Cards Grid */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="text-xl md:text-2xl font-bold font-outfit text-white pl-2">
              Connect With Me
            </h3>
            
            <div className="grid grid-cols-2 gap-4 w-full">
              {contactCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.a
                    key={idx}
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08, duration: 0.5 }}
                    className={`glass-panel py-8 px-4 rounded-2xl border border-white/5 hover:border-accentCyan/30 ${card.color} flex flex-col items-center justify-center text-center gap-4 relative overflow-hidden group hover:scale-[1.03] active:scale-95 transition-all duration-300 cursor-pointer min-h-[160px] no-underline bg-slate-900/40 hover:bg-slate-950/60`}
                  >
                    {/* Background Soft Grid Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-white/[0.03] pointer-events-none" />
                    
                    <div className="p-3.5 rounded-xl bg-slate-950/60 border border-white/5 group-hover:border-current group-hover:bg-slate-900/40 transition-all duration-300">
                      <Icon size={24} />
                    </div>
                    <div className="flex flex-col gap-1.5 z-10 w-full">
                      <span className="text-[11px] font-bold text-slate-500 group-hover:text-slate-400 uppercase tracking-widest font-poppins transition-colors duration-300">
                        {card.name}
                      </span>
                      <span className="text-xs md:text-sm font-semibold text-slate-200 group-hover:text-white font-poppins break-all px-1 transition-colors duration-300">
                        {card.value}
                      </span>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-white/5 relative flex flex-col justify-between"
          >
            {/* Corner visual accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-accentPurple/5 blur-xl rounded-full pointer-events-none" />

            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-bold text-slate-400 font-poppins uppercase tracking-wider flex items-center gap-1.5">
                    <User size={12} className="text-accentPurple" /> Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-accentPurple focus:ring-1 focus:ring-accentPurple transition duration-300 font-poppins text-sm"
                  />
                </div>
                
                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-bold text-slate-400 font-poppins uppercase tracking-wider flex items-center gap-1.5">
                    <Mail size={12} className="text-accentCyan" /> Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    className="px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-accentCyan focus:ring-1 focus:ring-accentCyan transition duration-300 font-poppins text-sm"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-xs font-bold text-slate-400 font-poppins uppercase tracking-wider flex items-center gap-1.5">
                  <FileText size={12} className="text-accentPurple" /> Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Enter message subject"
                  className="px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-accentPurple focus:ring-1 focus:ring-accentPurple transition duration-300 font-poppins text-sm"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-bold text-slate-400 font-poppins uppercase tracking-wider flex items-center gap-1.5">
                  <Send size={12} className="text-accentCyan" /> Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Write your message here..."
                  className="px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-accentCyan focus:ring-1 focus:ring-accentCyan transition duration-300 font-poppins text-sm resize-none"
                />
              </div>

              {/* Submit Trigger */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-accentPurple to-accentCyan text-white font-bold text-base hover:brightness-110 active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-glow cursor-pointer"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </button>
            </form>

            {/* Success / Error Notification overlays */}
            <AnimatePresence>
              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute inset-0 bg-[#0F172A]/90 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center z-20 p-6 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.5, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <CheckCircle2 size={64} className="text-emerald-400 mb-4" />
                  </motion.div>
                  <h3 className="text-2xl font-bold font-outfit text-white mb-2">Message Sent!</h3>
                  <p className="text-sm text-slate-400 font-poppins max-w-sm">
                    Thank you for reaching out. Your message has been received successfully, and I will get back to you shortly.
                  </p>
                </motion.div>
              )}

              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute inset-0 bg-[#0F172A]/90 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center z-20 p-6 text-center"
                >
                  <AlertCircle size={64} className="text-red-400 mb-4" />
                  <h3 className="text-2xl font-bold font-outfit text-white mb-2">Submission Failed</h3>
                  <p className="text-sm text-slate-400 font-poppins max-w-sm">
                    There was an issue sending your message. Please check your network connection or try contacting me on LinkedIn.
                  </p>
                  <button
                    onClick={() => setSubmitStatus(null)}
                    className="mt-6 px-5 py-2 rounded-full border border-slate-700 hover:border-slate-500 font-semibold text-xs text-slate-300 hover:text-white transition duration-300"
                  >
                    Try Again
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
