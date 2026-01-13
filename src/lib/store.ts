// Zustand store for global state management
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Sketch, CartItem, CartState, GalleryFilters, ModalState, SketchCategory } from './types';
import { sketches } from './data';

interface AppStore {
  // Cart state
  cart: CartState;
  addToCart: (sketch: Sketch) => void;
  removeFromCart: (sketchId: string) => void;
  updateQuantity: (sketchId: string, quantity: number) => void;
  clearCart: () => void;

  // Gallery filters
  filters: GalleryFilters;
  setCategoryFilter: (category: SketchCategory) => void;
  setPriceRange: (range: [number, number]) => void;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;

  // Modal state
  modal: ModalState;
  openModal: (sketch: Sketch) => void;
  closeModal: () => void;

  // Computed values
  filteredSketches: () => Sketch[];
}

const initialCartState: CartState = {
  items: [],
  totalItems: 0,
  totalPrice: 0
};

const initialFilters: GalleryFilters = {
  category: 'all',
  priceRange: [0, 500],
  searchQuery: ''
};

const initialModalState: ModalState = {
  isOpen: false,
  selectedSketch: null
};

export const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      cart: initialCartState,
      filters: initialFilters,
      modal: initialModalState,

      // Cart actions
      addToCart: (sketch: Sketch) => {
        set((state) => {
          const existingItem = state.cart.items.find(item => item.sketch.id === sketch.id);

          let newItems: CartItem[];
          if (existingItem) {
            newItems = state.cart.items.map(item =>
              item.sketch.id === sketch.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
          } else {
            newItems = [...state.cart.items, { sketch, quantity: 1 }];
          }

          const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
          const totalPrice = newItems.reduce((sum, item) => sum + (item.sketch.price * item.quantity), 0);

          return {
            cart: {
              items: newItems,
              totalItems,
              totalPrice
            }
          };
        });
      },

      removeFromCart: (sketchId: string) => {
        set((state) => {
          const newItems = state.cart.items.filter(item => item.sketch.id !== sketchId);
          const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
          const totalPrice = newItems.reduce((sum, item) => sum + (item.sketch.price * item.quantity), 0);

          return {
            cart: {
              items: newItems,
              totalItems,
              totalPrice
            }
          };
        });
      },

      updateQuantity: (sketchId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeFromCart(sketchId);
          return;
        }

        set((state) => {
          const newItems = state.cart.items.map(item =>
            item.sketch.id === sketchId
              ? { ...item, quantity }
              : item
          );
          const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
          const totalPrice = newItems.reduce((sum, item) => sum + (item.sketch.price * item.quantity), 0);

          return {
            cart: {
              items: newItems,
              totalItems,
              totalPrice
            }
          };
        });
      },

      clearCart: () => {
        set({ cart: initialCartState });
      },

      // Filter actions
      setCategoryFilter: (category: SketchCategory) => {
        set((state) => ({
          filters: { ...state.filters, category }
        }));
      },

      setPriceRange: (range: [number, number]) => {
        set((state) => ({
          filters: { ...state.filters, priceRange: range }
        }));
      },

      setSearchQuery: (query: string) => {
        set((state) => ({
          filters: { ...state.filters, searchQuery: query }
        }));
      },

      resetFilters: () => {
        set({ filters: initialFilters });
      },

      // Modal actions
      openModal: (sketch: Sketch) => {
        set({
          modal: {
            isOpen: true,
            selectedSketch: sketch
          }
        });
      },

      closeModal: () => {
        set({
          modal: {
            isOpen: false,
            selectedSketch: null
          }
        });
      },

      // Computed filtered sketches
      filteredSketches: () => {
        const { filters } = get();

        return sketches.filter(sketch => {
          // Category filter
          if (filters.category !== 'all' && sketch.category !== filters.category) {
            return false;
          }

          // Price range filter
          if (sketch.price < filters.priceRange[0] || sketch.price > filters.priceRange[1]) {
            return false;
          }

          // Search query filter
          if (filters.searchQuery) {
            const query = filters.searchQuery.toLowerCase();
            const matchesTitle = sketch.title.toLowerCase().includes(query);
            const matchesDescription = sketch.description.toLowerCase().includes(query);
            const matchesCategory = sketch.category.toLowerCase().includes(query);

            if (!matchesTitle && !matchesDescription && !matchesCategory) {
              return false;
            }
          }

          return true;
        });
      }
    }),
    {
      name: 'sketch-portfolio-storage',
      partialize: (state) => ({
        cart: state.cart,
        filters: state.filters
      })
    }
  )
);
