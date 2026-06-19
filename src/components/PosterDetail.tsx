import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Poster, LayoutSettings } from '../types';
import { X, Copy, Check, Eye, Layout, Type, Compass, HelpCircle } from 'lucide-react';

interface PosterDetailProps {
  poster: Poster | null;
  onClose: () => void;
  settings: LayoutSettings;
}

type FrameStyle = 'none' | 'black' | 'oak' | 'white';

export function PosterDetail({ poster, onClose, settings }: PosterDetailProps) {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [frameStyle, setFrameStyle] = useState<FrameStyle>('none');
  const [showGridOverlay, setShowGridOverlay] = useState(false);

  if (!poster) return null;

  const handleCopyColor = (colorHex: string) => {
    navigator.clipboard.writeText(colorHex).then(() => {
      setCopiedColor(colorHex);
      setTimeout(() => setCopiedColor(null), 2000);
    });
  };

  // Get active framework custom classes
  const getFrameClasses = () => {
    switch (frameStyle) {
      case 'black':
        return 'border-[16px] border-zinc-950 shadow-2xl ring-1 ring-zinc-800/20';
      case 'oak':
        return 'border-[16px] border-[#C3A27D] shadow-2xl ring-1 ring-[#AF8E69]/30';
      case 'white':
        return 'border-[16px] border-neutral-100 shadow-2xl ring-1 ring-neutral-300/40';
      case 'none':
      default:
        return 'border border-black/5 shadow-lg';
    }
  };

  const getOverlayTone = () => {
    switch (settings.bgColor) {
      case 'charcoal': return 'bg-zinc-900/95 text-zinc-100';
      case 'cream': return 'bg-[#F9F6F0]/95 text-[#2C2A29] border-[#E8E1D0]';
      case 'white':
      default:
        return 'bg-white/95 text-zinc-900 border-zinc-200';
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex justify-end" id="poster-detail-modal">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        />

        {/* Sliding Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 26, stiffness: 220 }}
          className="relative w-full max-w-4xl h-full flex flex-col md:flex-row bg-[#FAF7F2] dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 shadow-2xl overflow-y-auto md:overflow-hidden z-10"
        >
          {/* Close button - Floating on Top Right on Mobile */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 md:right-8 md:top-8 p-2 rounded-full bg-black/10 hover:bg-black/20 text-zinc-800 dark:text-zinc-200 hover:scale-105 transition-all z-40 cursor-pointer"
            aria-label="Close panel"
          >
            <X size={20} />
          </button>

          {/* LEFT: Poster Simulator & Visualizers (50% width on Desktop) */}
          <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center items-center bg-zinc-100 dark:bg-zinc-900/40 border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800/80">
            {/* Visualizer Frame Preview Container */}
            <div className="w-full max-w-sm flex-1 flex flex-col justify-center items-center mt-6">
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 mb-6 block">
                Visual Mockup Simulator
              </span>

              {/* Physical Mockup Canvas Stage */}
              <div className="relative w-full aspect-[3/4] flex items-center justify-center p-4 rounded-xl bg-zinc-200/50 dark:bg-zinc-800/20 shadow-inner/50">
                <div className={`relative transition-all duration-300 max-w-[85%] h-auto ${getFrameClasses()}`}>
                  <img
                    src={poster.imageUrl}
                    alt={poster.title}
                    referrerPolicy="no-referrer"
                    className="w-full object-cover select-none"
                  />

                  {/* Grid System Overlay simulator */}
                  {showGridOverlay && (
                    <div className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-4 opacity-40 mix-blend-difference border border-[#E61B23]">
                      <div className="border-r border-b border-[#E61B23] border-dashed" />
                      <div className="border-r border-b border-[#E61B23] border-dashed" />
                      <div className="border-b border-[#E61B23] border-dashed" />
                      
                      <div className="border-r border-b border-[#E61B23] border-dashed" />
                      <div className="border-r border-b border-[#E61B23] border-dashed" />
                      <div className="border-b border-[#E61B23] border-dashed" />
                      
                      <div className="border-r border-b border-[#E61B23] border-dashed" />
                      <div className="border-r border-b border-[#E61B23] border-dashed" />
                      <div className="border-b border-[#E61B23] border-dashed" />
                      
                      <div className="border-r border-[#E61B23]" />
                      <div className="border-r border-[#E61B23]" />
                      <div className="border-none" />
                    </div>
                  )}

                  {/* Dynamic shadow glow */}
                  <div className="absolute -inset-1 pointer-events-none opacity-10 bg-radial from-white to-transparent" />
                </div>
              </div>

              {/* Simulation Customization Panel */}
              <div className="w-full mt-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 p-4 rounded-lg flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-wider text-zinc-500">FRAME SIMULATOR</span>
                  <div className="flex gap-1.5">
                    {(['none', 'black', 'oak', 'white'] as FrameStyle[]).map((style) => (
                      <button
                        key={style}
                        onClick={() => setFrameStyle(style)}
                        className={`text-[10px] font-mono py-1 px-2 uppercase transition-all border ${
                          frameStyle === style
                            ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-900 border-zinc-950 dark:border-white'
                            : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:text-zinc-950 dark:hover:text-white'
                        }`}
                      >
                        {style === 'none' ? 'Print' : style}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-zinc-200/60 dark:border-zinc-800 pt-2.5 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-wider text-zinc-500">GRID DECONSTRUCTION</span>
                  <button
                    onClick={() => setShowGridOverlay(!showGridOverlay)}
                    className={`flex items-center gap-1.5 text-[10px] font-mono px-2 py-1 uppercase rounded-sm border transition-colors ${
                      showGridOverlay
                        ? 'bg-[#E61B23]/10 text-[#E61B23] border-[#E61B23]/40 font-medium'
                        : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-500 border-zinc-200 dark:border-zinc-700 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    <Layout size={10} />
                    <span>{showGridOverlay ? 'Grid Active' : 'Show Grid'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Analytical Editorial Breakdown (50% width on Desktop) */}
          <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-between overflow-y-auto max-h-full">
            {/* Poster Meta Content */}
            <div className="space-y-6 md:space-y-8 mt-4 md:mt-2">
              {/* Category, Year, Code Header */}
              <div className="flex justify-between items-center border-b border-[#F5F5F5] dark:border-zinc-800 pb-4">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#999999]">Swatches Catalogue Entry</span>
                  <span className="block font-mono text-[10px] uppercase text-zinc-500 mt-1">
                    Cat: <span className="text-zinc-900 dark:text-white font-semibold">{poster.category}</span>
                  </span>
                </div>
                <div className="text-right">
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-zinc-400">ARCHIVE_ID</span>
                  <span className="font-mono text-xs font-bold text-zinc-800 dark:text-zinc-300">00{poster.id}_REF</span>
                </div>
              </div>

              {/* Main Titles */}
              <div className="space-y-2">
                <h2 className="font-sans font-black tracking-tighter text-2xl md:text-3.5xl text-[#141414] dark:text-white leading-none uppercase">
                  {poster.title}
                </h2>
                <div className="flex items-center gap-3 text-xs text-[#999999] dark:text-zinc-400 font-mono uppercase tracking-wider">
                  <span className="font-bold text-[#141414] dark:text-white">{poster.designer}</span>
                  <span className="text-zinc-200 dark:text-zinc-700">|</span>
                  <span>{poster.year}</span>
                  <span className="text-zinc-200 dark:text-zinc-700">|</span>
                  <span>{poster.dimensions}</span>
                </div>
              </div>

              {/* Design Intent Detail (Point 4 overlay breakdown) */}
              <div className="space-y-3">
                <h4 className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#999999] font-bold border-b border-[#F5F5F5] dark:border-zinc-800/50 pb-2">
                  <Compass size={12} />
                  <span>Design Concept & Story</span>
                </h4>
                <p className="font-sans text-xs text-[#141414] dark:text-zinc-300 leading-relaxed font-light">
                  {poster.concept}
                </p>
                <p className="font-sans text-xs text-[#999999] dark:text-zinc-400 leading-relaxed font-light italic">
                  {poster.details}
                </p>
              </div>

              {/* Micro-Analytical Specs Grid */}
              <div className="grid grid-cols-2 gap-4 bg-[#F5F5F5] dark:bg-zinc-950 border border-[#EEEEEE] dark:border-zinc-800 p-4 rounded-sm">
                <div className="space-y-1">
                  <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-widest text-[#999999]">
                    <Type size={10} />
                    <span>Selected Typeface</span>
                  </span>
                  <p className="font-mono text-xs font-semibold text-[#141414] dark:text-zinc-200 truncate">
                    {poster.typography.join(', ')}
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-widest text-[#999999]">
                    <Layout size={10} />
                    <span>Structural Grid</span>
                  </span>
                  <p className="font-mono text-xs font-bold text-[#E61B23] truncate">
                    {poster.gridSystem}
                  </p>
                </div>
              </div>

              {/* Color Swatch Panel */}
              <div className="space-y-3">
                <div className="flex items-baseline justify-between border-b border-zinc-100 dark:border-zinc-800/50 pb-2">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 font-semibold">
                    Color Swatches Palette
                  </h4>
                  <span className="font-mono text-[9px] text-zinc-400">
                    Click swatch to copy hex
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {poster.colors.map((color) => {
                    const isCopied = copiedColor === color;
                    return (
                      <button
                        key={color}
                        onClick={() => handleCopyColor(color)}
                        className="group flex flex-col items-center gap-1.5 p-2 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-850 border border-zinc-200/60 dark:border-zinc-800/80 rounded transition-all hover:-translate-y-0.5 cursor-pointer"
                      >
                        {/* Swatch preview Block */}
                        <div
                          className="w-full aspect-square rounded-sm shadow-xs border border-black/10 transition-transform group-hover:scale-102"
                          style={{ backgroundColor: color }}
                        />
                        <div className="flex items-center justify-between gap-1 w-full mt-1.5 px-0.5">
                          <span className="font-mono text-[9px] text-zinc-600 dark:text-zinc-400 font-semibold uppercase truncate">
                            {color}
                          </span>
                          {isCopied ? (
                            <Check size={9} className="text-emerald-500" />
                          ) : (
                            <Copy size={9} className="text-zinc-400 group-hover:text-zinc-600 opacity-60 group-hover:opacity-100 transition-opacity" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Micro-Curator Footnote */}
            <div className="mt-8 pt-4 border-t border-zinc-200/50 dark:border-zinc-800 text-[10px] font-mono text-zinc-400 flex justify-between items-center">
              <span>POSTER ARCHIVE CATALOGUE NO. {poster.id}</span>
              <span className="uppercase text-[#E61B23]/80">Curated Collection</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
