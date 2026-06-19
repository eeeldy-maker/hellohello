import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Mail, Globe, MapPin, Landmark, ArrowDown } from 'lucide-react';

interface AboutContactPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutContactPanel({ isOpen, onClose }: AboutContactPanelProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setSubmitted(false);
      }, 3000);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex flex-col justify-start" id="about-contact-window">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/55 backdrop-blur-xs transition-opacity"
        />

        {/* Sliding Panel from Top */}
        <motion.div
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ type: 'spring', damping: 24, stiffness: 180 }}
          className="relative w-full max-h-[90vh] bg-[#FAF7F2] dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 border-b border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-y-auto z-10"
        >
          <div className="max-w-5xl mx-auto px-6 py-12 md:py-16 md:px-12 relative">
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 hover:scale-105 transition-all cursor-pointer z-20"
              aria-label="Close About Section"
            >
              <X size={18} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
              {/* Introduction Column (8cols on desktop) */}
              <div className="md:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="font-mono text-[10px] tracking-widest text-[#999999] uppercase">Curator Statement</span>
                  <h3 className="font-sans font-black tracking-tighter text-2xl md:text-3xl text-[#141414] dark:text-white uppercase">
                    Preserving Modernist Precision
                  </h3>
                </div>

                <div className="space-y-4 text-zinc-650 dark:text-zinc-305 font-sans text-xs md:text-sm font-light leading-relaxed">
                  <p>
                    <strong>Poster Archive // 01</strong> is an open-source architectural catalog collecting and deconstructing key benchmarks in graphic design history—from Weimar’s 1923 Bauhaus movement, Soviet constructivist vectors, to Max Bill’s rigorous post-war Swiss Grid systems.
                  </p>
                  <p>
                    Every artifact is analyzed through a critical typographic lens. We map out the exact modular grid layouts, identify the active typefaces, and swatch the color swatches that give each document its visual weight. This is a study dedicated to the beauty of strict boundaries, asymmetry, and elegant negative space (여백의 미).
                  </p>
                </div>

                <div className="pt-4 grid grid-cols-3 gap-6 border-t border-[#F5F5F5] dark:border-zinc-800">
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-[#999999]">Archived Works</span>
                    <span className="font-mono text-xs font-bold text-[#141414] dark:text-zinc-200">10 Classics</span>
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-[#999999]">Visual Quality</span>
                    <span className="font-mono text-xs font-bold text-[#141414] dark:text-zinc-200">Vector Pure</span>
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-[#999999]">Typographic</span>
                    <span className="font-mono text-xs font-bold text-[#141414] dark:text-zinc-200">Accurate</span>
                  </div>
                </div>
              </div>

              {/* Contact/Newsletter Column (5cols on desktop) */}
              <div className="md:col-span-5 space-y-6 md:border-l md:border-[#F5F5F5] md:dark:border-zinc-800 md:pl-12">
                <div className="space-y-2">
                  <span className="font-mono text-[10px] tracking-widest text-[#999999] uppercase">Get in Touch</span>
                  <h3 className="font-sans font-black tracking-tight text-lg text-zinc-950 dark:text-white uppercase leading-none">
                    Submit a Classic
                  </h3>
                </div>

                <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                  If you possess high-resolution design data, catalog coordinates, or original Swiss/Bauhaus posters, let Us deconstruct and immortalize them here.
                </p>

                {/* Simulated Form */}
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="curator@agency.org"
                      required
                      className="w-full font-mono text-xs p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:border-zinc-950 dark:focus:border-white text-zinc-800 dark:text-zinc-100"
                    />
                    <button
                      type="submit"
                      disabled={submitted}
                      className="absolute right-2 top-2 p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                    >
                      {submitted ? <span className="font-mono text-[10px] text-emerald-500 uppercase">Sent</span> : <Send size={14} />}
                    </button>
                  </div>
                  {submitted && (
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[10px] font-mono text-emerald-500 uppercase tracking-wider"
                    >
                      Subscription registered. Welcome to the collective.
                    </motion.p>
                  )}
                </form>

                {/* Structural Coordinates Metadata contact */}
                <div className="space-y-3 pt-4 border-t border-[#F5F5F5] dark:border-zinc-800 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  <div className="flex items-center gap-2">
                    <MapPin size={12} className="text-zinc-400" />
                    <span>Basle & Zurich Archive, Switzerland</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail size={12} className="text-zinc-400" />
                    <span>catalogue@poster-archive.xyz</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Landmark size={12} className="text-zinc-400" />
                    <span>Coordinate Office: UTC-08:00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
