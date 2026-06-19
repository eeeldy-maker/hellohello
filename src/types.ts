export interface Poster {
  id: string;
  title: string;
  designer: string;
  year: number;
  category: 'Bauhaus' | 'Swiss Modernism' | 'Minimalism' | 'Constructivism' | 'Brutalism' | 'Zen Art' | 'Color Theory' | 'Typographic';
  imageUrl: string;
  description: string;
  details: string;
  colors: string[];
  dimensions: string;
  typography: string[];
  gridSystem: string;
  concept: string; // Behind-the-scenes design concept
}

export interface ArchiveFilter {
  category: string;
  yearRange: [number, number];
  searchQuery: string;
  sortOrder: 'year-asc' | 'year-desc' | 'title';
}

export interface LayoutSettings {
  gutterSize: 'compact' | 'normal' | 'relaxed'; // Controls grid margin
  cols: 2 | 3 | 4 | 5; // Controls number of grid columns
  paperTexture: boolean; // Enables realistic tactile paper grain
  overlayMode: 'hover' | 'always' | 'clean'; // How text overlays are represented
  bgColor: 'white' | 'cream' | 'charcoal'; // Controls ambient color
}
