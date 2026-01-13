// TypeScript interfaces and types for the Sketch Portfolio application

export interface Sketch {
  id: string;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  category: SketchCategory;
  emoji: string; // For placeholder images
  featured?: boolean;
}

export type SketchCategory =
  | 'portrait'
  | 'landscape'
  | 'nature'
  | 'abstract'
  | 'character'
  | 'fantasy'
  | 'urban'
  | 'all';

export interface CartItem {
  sketch: Sketch;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}

export interface GalleryFilters {
  category: SketchCategory;
  priceRange: [number, number];
  searchQuery: string;
}

export interface ModalState {
  isOpen: boolean;
  selectedSketch: Sketch | null;
}

export interface AppState {
  cart: CartState;
  filters: GalleryFilters;
  modal: ModalState;
}

// Animation variants for Framer Motion
export interface AnimationVariants {
  hidden: { opacity: number; y?: number; scale?: number };
  visible: { opacity: number; y?: number; scale?: number; transition?: any };
}
