import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Modal({ isOpen, onClose, images, activeIndex, setActiveIndex }) {
  // Add keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && images && images.length > 1) {
        setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      }
      if (e.key === "ArrowRight" && images && images.length > 1) {
        setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, images, onClose, setActiveIndex]);

  if (!isOpen) return null;

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white/70 hover:text-white hover:bg-white/10 transition p-2 rounded-full z-50 cursor-pointer border border-white/5 bg-white/5"
          >
            <X size={24} />
          </button>

          {/* Navigation Controls */}
          {images && images.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-6 text-white/70 hover:text-white hover:bg-white/10 transition p-3 rounded-full z-50 cursor-pointer border border-white/5 bg-white/5"
              >
                <ChevronLeft size={28} />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-6 text-white/70 hover:text-white hover:bg-white/10 transition p-3 rounded-full z-50 cursor-pointer border border-white/5 bg-white/5"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}

          {/* Image Display */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl max-h-[85vh] flex flex-col items-center justify-center"
          >
            {images && images[activeIndex] ? (
              <img
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                className="max-w-full max-h-[75vh] rounded-lg border border-white/10 shadow-2xl object-contain select-none"
              />
            ) : null}
            
            {images && images[activeIndex] && (
              <p className="text-white/80 mt-4 font-poppins text-base tracking-wide font-medium bg-slate-900/60 px-4 py-2 rounded-full border border-white/5">
                {images[activeIndex].alt}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
