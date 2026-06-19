import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Poster, LayoutSettings } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface PosterCardProps {
  key?: string;
  poster: Poster;
  settings: LayoutSettings;
  onClick: () => void;
}

export function PosterCard({ poster, settings, onClick }: PosterCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  // Map settings to class strings
  const getGutterClass = () => {
    switch (settings.gutterSize) {
      case 'compact': return 'p-2';
      case 'normal': return 'p-4 md:p-6';
      case 'relaxed': return 'p-6 md:p-10';
      default: return 'p-4';
    }
  };

  const getCardBg = () => {
    switch (settings.bgColor) {
      case 'charcoal': return 'bg-zinc-900 border-zinc-800 text-zinc-100';
      case 'cream': return 'bg-[#FAF7F2] border-[#E8E1D0] text-[#141414]';
      case 'white':
      default:
        return 'bg-white border-[#EEEEEE] text-[#141414]';
    }
  };

  // Determine overlay classes based on settings
  const showOverlayAlways = settings.overlayMode === 'always';
  const showOverlayHover = settings.overlayMode === 'hover';
  const showOverlayClean = settings.overlayMode === 'clean';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative flex flex-col justify-between border transition-all duration-500 overflow-hidden cursor-pointer ${getCardBg()} ${getGutterClass()} shadow-sm hover:shadow-md hover:border-[#CCCCCC]`}
      onClick={onClick}
      id={`poster-card-${poster.id}`}
    >
      {/* Aspect Ratio Container for Poster */}
      <div className="relative aspect-[3/4] w-full bg-[#F5F5F5] overflow-hidden border border-[#EEEEEE]">
        {/* Skeleton Loader */}
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-neutral-100 animate-pulse">
            <span className="font-mono text-[9px] tracking-widest text-[#999999]">SWATCH_LOADING...</span>
          </div>
        )}

        {/* Poster Image */}
        <img
          src={poster.imageUrl}
          alt={poster.title}
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out-back ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          } ${showOverlayHover ? 'group-hover:scale-105' : 'hover:scale-102'}`}
        />

        {/* Hover Overlay - Behind the Work (Point 4 in Request) */}
        {showOverlayHover && (
          <div className="absolute inset-0 bg-[#000000] opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex flex-col justify-end p-5 text-white z-20">
            <div className="text-[10px] uppercase tracking-[0.1em] mb-2 opacity-50 font-mono">Behind the Work</div>
            <p className="text-xs leading-relaxed font-light italic font-sans text-neutral-200">
              "{poster.concept}"
            </p>
            <div className="mt-4 pt-4 border-t border-white/20 flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-widest font-bold text-white">Read Full Story</span>
              <span className="font-mono text-[9px] opacity-40">{poster.year}</span>
            </div>
          </div>
        )}

        {/* Clean Focus mode indicator */}
        {showOverlayClean && (
          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
            <span className="bg-black/95 text-white border border-white/20 text-[9px] font-mono tracking-widest py-1 px-2 uppercase">
              Deconstruct
            </span>
          </div>
        )}
      </div>

      {/* Footer Meta Text (Visible when Not in Hover Overlay) */}
      {!showOverlayHover && (
        <div className="mt-4 flex flex-col justify-between pt-3 border-t border-[#F5F5F5] dark:border-zinc-800">
          <div className="flex items-baseline justify-between gap-2">
            <h4 className="text-[11px] font-bold uppercase tracking-tight text-[#141414] dark:text-zinc-100 truncate">
              {poster.title}
            </h4>
            <span className="text-[10px] font-light text-[#999999] flex-shrink-0">
              {poster.year}
            </span>
          </div>

          <div className="flex items-center justify-between mt-1 text-[11px] text-neutral-500 dark:text-neutral-400">
            <span className="italic font-light truncate">{poster.designer}</span>
            <span className="font-mono uppercase tracking-widest text-[9px] text-[#999999] bg-[#F5F5F5]/80 dark:bg-zinc-800 px-1.5 py-0.5 rounded-sm flex-shrink-0">
              {poster.category}
            </span>
          </div>

          {/* If overlay mode is always, show a sneak peek of details */}
          {showOverlayAlways && (
            <p className="mt-3 text-xs font-light text-neutral-400 dark:text-neutral-500 leading-normal line-clamp-2">
              {poster.concept}
            </p>
          )}
        </div>
      )}

      {/* Quick swatches in normal metadata display */}
      {!showOverlayHover && (
        <div className="mt-3 flex gap-1 h-1 w-full rounded-full overflow-hidden opacity-80">
          {poster.colors.map((color, i) => (
            <div
              key={i}
              className="h-full flex-1"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
