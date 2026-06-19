import React, { useState, useMemo } from 'react';
import { POSTERS } from './data';
import { Poster, LayoutSettings } from './types';
import { PosterCard } from './components/PosterCard';
import { PosterDetail } from './components/PosterDetail';
import { AboutContactPanel } from './components/AboutContactPanel';
import { 
  Sliders, 
  Search, 
  HelpCircle, 
  RefreshCw, 
  Layers, 
  Grid, 
  Eye, 
  Inbox, 
  Sparkles,
  Columns,
  ArrowUpDown,
  BookOpen,
  Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [selectedPoster, setSelectedPoster] = useState<Poster | null>(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'year-asc' | 'year-desc' | 'title'>('year-desc');
  const [showControls, setShowControls] = useState(false);

  // Elite Layout Settings states
  const [settings, setSettings] = useState<LayoutSettings>({
    gutterSize: 'normal',
    cols: 3,
    paperTexture: true,
    overlayMode: 'hover',
    bgColor: 'cream'
  });

  // Calculate static categories from posters
  const categories = useMemo(() => {
    const list = new Set(POSTERS.map((p) => p.category));
    return ['All', ...Array.from(list)];
  }, []);

  // Filter & Search Logic
  const filteredPosters = useMemo(() => {
    let result = [...POSTERS];

    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.designer.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.year.toString().includes(q) ||
          p.concept.toLowerCase().includes(q)
      );
    }

    // Sort order logic
    result.sort((a, b) => {
      if (sortOrder === 'year-asc') return a.year - b.year;
      if (sortOrder === 'year-desc') return b.year - a.year;
      if (sortOrder === 'title') return a.title.localeCompare(b.title);
      return 0;
    });

    return result;
  }, [selectedCategory, searchQuery, sortOrder]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortOrder('year-desc');
  };

  const resetLayoutLab = () => {
    setSettings({
      gutterSize: 'normal',
      cols: 3,
      paperTexture: true,
      overlayMode: 'hover',
      bgColor: 'cream'
    });
  };

  // Class Mapper for Grid columns
  const getGridColsClass = () => {
    switch (settings.cols) {
      case 2: return 'grid-cols-1 md:grid-cols-2';
      case 4: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
      case 5: return 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5';
      case 3:
      default:
        return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
    }
  };

  // Class Mapper for Gutter margin
  const getGridGapClass = () => {
    switch (settings.gutterSize) {
      case 'compact': return 'gap-3 md:gap-4';
      case 'relaxed': return 'gap-8 md:gap-16';
      case 'normal':
      default:
        return 'gap-6 md:gap-10';
    }
  };

  // Class Mapper for background styling
  const getBgColorClass = () => {
    switch (settings.bgColor) {
      case 'charcoal': return 'bg-[#121212] text-zinc-100 paper-grain-dark dark';
      case 'cream': return 'bg-[#FAF7F2] text-[#2C2A29]';
      case 'white':
      default:
        return 'bg-white text-zinc-900';
    }
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-500 ${getBgColorClass()} ${settings.paperTexture ? 'paper-grain' : ''}`} id="poster-root-layout">
      
      {/* 1. Thin Navigation Bar (Point 1 in Request) */}
      <header className="border-b border-[#F5F5F5] dark:border-zinc-800/80 sticky top-0 bg-white/90 dark:bg-zinc-900/40 backdrop-blur-md z-30 transition-colors">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-12 flex items-center justify-between">
          {/* Site name (left) resembling the Archive / 01 brand */}
          <div className="flex items-center gap-3">
            <h1 className="text-xs font-black tracking-widest uppercase text-[#141414] dark:text-zinc-100">
              ARCHIVE // 01
            </h1>
            <span className="hidden sm:inline font-mono text-[9px] text-[#999999] tracking-widest bg-[#F5F5F5] dark:bg-zinc-800 px-1.5 py-0.5 uppercase">
              10 Swatches
            </span>
          </div>

          {/* About/Contact (right) & Controls button (retains all interactive states) */}
          <nav className="flex items-center gap-8 text-[10px] font-medium uppercase tracking-[0.2em]">
            <button
              onClick={() => setShowControls(!showControls)}
              className={`transition-all hover:opacity-100 flex items-center gap-1.5 cursor-pointer ${
                showControls 
                  ? 'text-black dark:text-white font-bold opacity-100' 
                  : 'text-zinc-700 dark:text-zinc-300 opacity-60'
              }`}
            >
              <Sliders size={11} />
              <span>Lab</span>
            </button>
            <button
              onClick={() => setIsAboutOpen(true)}
              className="text-[#E61B23] hover:text-[#000000] dark:text-red-400 font-bold opacity-80 hover:opacity-100 flex items-center gap-1 cursor-pointer"
            >
              <BookOpen size={11} />
              <span>About / Contact</span>
            </button>
          </nav>
        </div>

        {/* Dynamic Slidout "Layout Lab" Control Center (Point 2, 3, 5 customizer) */}
        <AnimatePresence>
          {showControls && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-zinc-200/55 dark:border-zinc-800/80 bg-[#FCFAF5] dark:bg-zinc-900/60 overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                
                {/* Control 1: Column density */}
                <div className="space-y-2">
                  <label className="flex items-center gap-1.5 font-mono text-[10px] uppercase font-semibold text-zinc-400">
                    <Columns size={11} className="text-zinc-500" />
                    <span>Grid Columns</span>
                  </label>
                  <div className="flex gap-1 bg-zinc-200/40 dark:bg-zinc-800/60 p-0.5 rounded border border-zinc-200/35 dark:border-zinc-700/30">
                    {([2, 3, 4, 5] as const).map((col) => (
                      <button
                        key={col}
                        onClick={() => setSettings({ ...settings, cols: col })}
                        className={`flex-1 font-mono text-xs py-1.5 rounded transition-all cursor-pointer ${
                          settings.cols === col
                            ? 'bg-white dark:bg-zinc-700 text-zinc-950 dark:text-white shadow-xs font-semibold'
                            : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                        }`}
                      >
                        {col} Col
                      </button>
                    ))}
                  </div>
                </div>

                {/* Control 2: Gutter Gutter (Point 2 in request) */}
                <div className="space-y-2">
                  <label className="flex items-center gap-1.5 font-mono text-[10px] uppercase font-semibold text-zinc-400">
                    <Grid size={11} className="text-zinc-500" />
                    <span>Grid Gutter (여백)</span>
                  </label>
                  <div className="flex gap-1 bg-zinc-200/40 dark:bg-zinc-800/60 p-0.5 rounded border border-zinc-200/35 dark:border-zinc-700/30">
                    {(['compact', 'normal', 'relaxed'] as const).map((size) => (
                      <button
                        key={size}
                        onClick={() => setSettings({ ...settings, gutterSize: size })}
                        className={`flex-1 font-mono text-[10px] py-1.5 rounded transition-all uppercase cursor-pointer ${
                          settings.gutterSize === size
                            ? 'bg-white dark:bg-zinc-700 text-zinc-950 dark:text-white shadow-xs font-semibold'
                            : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Control 3: Background Canvas Theme (Point 5 in request) */}
                <div className="space-y-2">
                  <label className="flex items-center gap-1.5 font-mono text-[10px] uppercase font-semibold text-zinc-400">
                    <Layers size={11} className="text-zinc-500" />
                    <span>Canvas Paper Theme</span>
                  </label>
                  <div className="flex gap-1 bg-zinc-200/40 dark:bg-zinc-800/60 p-0.5 rounded border border-zinc-200/35 dark:border-zinc-700/30">
                    {(['white', 'cream', 'charcoal'] as const).map((bg) => (
                      <button
                        key={bg}
                        onClick={() => setSettings({ ...settings, bgColor: bg })}
                        className={`flex-1 font-mono text-[10px] py-1.5 rounded transition-all uppercase cursor-pointer ${
                          settings.bgColor === bg
                            ? 'bg-white dark:bg-zinc-700 text-zinc-950 dark:text-white shadow-xs font-semibold'
                            : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                        }`}
                      >
                        {bg}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Control 4: Information Overlay (Point 4 in request) */}
                <div className="space-y-2">
                  <label className="flex items-center gap-1.5 font-mono text-[10px] uppercase font-semibold text-zinc-400">
                    <Eye size={11} className="text-zinc-500" />
                    <span>Interactive Overlay</span>
                  </label>
                  <div className="flex gap-1 bg-zinc-200/40 dark:bg-zinc-800/60 p-0.5 rounded border border-zinc-200/35 dark:border-zinc-700/30">
                    {(['hover', 'always', 'clean'] as const).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setSettings({ ...settings, overlayMode: mode })}
                        className={`flex-1 font-mono text-[10px] py-1.5 rounded transition-all uppercase cursor-pointer ${
                          settings.overlayMode === mode
                            ? 'bg-white dark:bg-zinc-700 text-zinc-950 dark:text-white shadow-xs font-semibold'
                            : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                        }`}
                      >
                        {mode === 'hover' ? 'On Hover' : mode === 'always' ? 'Always' : 'Pure Art'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Control 5: Paper Grain Toggle */}
                <div className="space-y-2">
                  <label className="flex items-center gap-1.5 font-mono text-[10px] uppercase font-semibold text-zinc-400">
                    <Sparkles size={11} className="text-zinc-500" />
                    <span>Paper Texture Effect</span>
                  </label>
                  <button
                    onClick={() => setSettings({ ...settings, paperTexture: !settings.paperTexture })}
                    className={`w-full font-mono text-xs py-1.5 px-3 rounded border text-center transition-all cursor-pointer ${
                      settings.paperTexture
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-600 dark:text-emerald-400 font-semibold'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 border-zinc-200 dark:border-zinc-700 hover:text-zinc-900'
                    }`}
                  >
                    {settings.paperTexture ? 'Tactile Grain Live' : 'Plain Digital Screen'}
                  </button>
                </div>

              </div>
              
              {/* Reset controls button bar */}
              <div className="border-t border-zinc-200/40 dark:border-zinc-850 px-4 md:px-8 py-2 flex justify-end">
                <button
                  onClick={resetLayoutLab}
                  className="flex items-center gap-1 text-[10px] font-mono text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <RefreshCw size={10} />
                  <span>Restore Lab Defaults</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Top-level Filtering / Sorting / Grid Controls */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-8 md:py-12 space-y-8">
        
        {/* Curatorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#F5F5F5] dark:border-zinc-800 pb-8">
          <div className="space-y-1">
            <span className="font-mono text-[9px] tracking-widest text-[#999999] uppercase">MUSEUM ARCHIVE CATALOGUE v1.2</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter leading-none text-[#141414] dark:text-zinc-100 uppercase">
              POSTER ARCHIVE
            </h2>
            <p className="font-sans text-[10px] uppercase tracking-widest text-[#999999] max-w-2xl font-light leading-relaxed">
              Curated Works 1682 — 2026 // A Experiment in Negative Space & Gutter Tension (여백의 미)
            </p>
          </div>

          {/* Core metrics panel */}
          <div className="hidden lg:flex gap-8 text-right font-mono text-[9px] uppercase tracking-wider text-[#999999] border-l border-[#F5F5F5] dark:border-zinc-805 pl-8">
            <div>
              <span className="block text-[8px] opacity-60">Curated Span</span>
              <span className="font-bold text-[#141414] dark:text-zinc-200">1682—2026</span>
            </div>
            <div>
              <span className="block text-[8px] opacity-60">Grid Density</span>
              <span className="font-bold text-[#141414] dark:text-zinc-200">{settings.cols} Columns</span>
            </div>
            <div>
              <span className="block text-[8px] opacity-60">Gutter size</span>
              <span className="font-bold text-[#141414] dark:text-zinc-200 uppercase">{settings.gutterSize}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Tool Utility Bar (Search, Category selection, Order) */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200/40 dark:border-zinc-800/60 pb-6">
          
          {/* Left: Category Swatches */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`text-[10px] font-mono px-3 py-1.5 uppercase transition-all rounded-sm border ${
                  selectedCategory === category
                    ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-900 border-zinc-950 dark:border-white font-medium'
                    : 'bg-zinc-100/50 dark:bg-zinc-900/50 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 border-transparent hover:border-zinc-200'
                } cursor-pointer`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Right: Search + Sorting */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative w-full sm:w-60">
              <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-zinc-400">
                <Search size={12} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search designer, title, grid..."
                className="w-full font-mono text-xs pl-8 pr-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:border-zinc-950 dark:focus:border-white placeholder-zinc-400 text-zinc-800 dark:text-white"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-2.5 text-[9px] font-mono text-zinc-400 hover:text-zinc-900 cursor-pointer"
                >
                  CLEAR
                </button>
              )}
            </div>

            {/* Chronological Sorting */}
            <div className="flex items-center gap-1.5 w-full sm:w-auto">
              <span className="text-[10px] font-mono text-zinc-400 uppercase hidden sm:inline whitespace-nowrap">
                Sort Chronology:
              </span>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="w-full sm:w-auto font-mono text-xs py-2 px-3 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-850 dark:text-zinc-200 focus:outline-none"
              >
                <option value="year-desc">Newest First</option>
                <option value="year-asc">Oldest First</option>
                <option value="title">Alphabetical (A-Z)</option>
              </select>
            </div>
          </div>
        </section>

        {/* 3. Poster Grid Stage (Point 2 - Wide responsive gutter) */}
        <section className="relative">
          {filteredPosters.length > 0 ? (
            <motion.div 
              layout
              className={`grid ${getGridColsClass()} ${getGridGapClass()}`}
              id="poster-archive-grid"
            >
              <AnimatePresence mode="popLayout">
                {filteredPosters.map((poster) => (
                  <PosterCard
                    key={poster.id}
                    poster={poster}
                    settings={settings}
                    onClick={() => setSelectedPoster(poster)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center space-y-4 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg p-6"
            >
              <div className="p-3 bg-zinc-50 dark:bg-zinc-900 rounded-full text-zinc-400">
                <Inbox size={24} />
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-medium text-zinc-800 dark:text-zinc-200">
                  No matching posters archived
                </h4>
                <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 max-w-sm">
                  We currently archive 10 strict masterpieces. Adjust your search parameters or query keywords.
                </p>
              </div>
              <button
                onClick={resetFilters}
                className="font-mono text-xs py-1.5 px-4 bg-zinc-950 dark:bg-white text-white dark:text-zinc-900 rounded cursor-pointer"
              >
                Reset Filter Parameters
              </button>
            </motion.div>
          )}
        </section>

        {/* Interactive Detail Modal Drawer */}
        <PosterDetail
          poster={selectedPoster}
          onClose={() => setSelectedPoster(null)}
          settings={settings}
        />

        {/* Slide-out About/Contact panel */}
        <AboutContactPanel
          isOpen={isAboutOpen}
          onClose={() => setIsAboutOpen(false)}
        />
      </main>

      {/* 4. Elegant Editorial Footer (Modernist) */}
      <footer className="border-t border-[#F5F5F5] dark:border-zinc-800 bg-white dark:bg-zinc-950 transition-colors py-6">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-widest text-[#999999]">
          {/* Left Block: Sleek geometric progress line */}
          <div className="flex items-center gap-4 select-none">
            <div className="w-24 h-[1px] bg-[#EEEEEE] relative hidden sm:block">
              <div className="absolute left-0 top-0 h-full w-1/3 bg-[#141414] dark:bg-zinc-100"></div>
            </div>
            <span>Explore Curatorial Balance (여백의 미)</span>
          </div>

          {/* Right Links & Credits */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <button onClick={() => setIsAboutOpen(true)} className="hover:text-black dark:hover:text-white cursor-pointer select-none">About</button>
            <button onClick={() => setIsAboutOpen(true)} className="hover:text-black dark:hover:text-white cursor-pointer select-none">Index</button>
            <span className="italic font-serif text-[11px] tracking-normal lowercase opacity-70 select-none">Designed by Archive Studio © 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
