// Sample sketch data for the portfolio
import { Sketch } from './types';

export const sketches: Sketch[] = [
  {
    id: 'portrait-study',
    title: 'Portrait Study',
    description: 'Detailed charcoal portrait capturing emotion and depth',
    price: 150,
    imageUrl: '/api/placeholder/400/350', // Will be replaced with actual images
    category: 'portrait',
    emoji: '🎨',
    featured: true
  },
  {
    id: 'urban-landscape',
    title: 'Urban Landscape',
    description: 'Pen and ink cityscape with intricate architectural details',
    price: 200,
    imageUrl: '/api/placeholder/400/350',
    category: 'urban',
    emoji: '🖊️',
    featured: true
  },
  {
    id: 'nature-series',
    title: 'Nature Series',
    description: 'Botanical study showcasing organic forms and textures',
    price: 120,
    imageUrl: '/api/placeholder/400/350',
    category: 'nature',
    emoji: '✍️'
  },
  {
    id: 'abstract-expression',
    title: 'Abstract Expression',
    description: 'Contemporary abstract piece exploring movement and space',
    price: 180,
    imageUrl: '/api/placeholder/400/350',
    category: 'abstract',
    emoji: '🖌️',
    featured: true
  },
  {
    id: 'character-design',
    title: 'Character Design',
    description: 'Original character concept with detailed features',
    price: 160,
    imageUrl: '/api/placeholder/400/350',
    category: 'character',
    emoji: '🎭'
  },
  {
    id: 'fantasy-illustration',
    title: 'Fantasy Illustration',
    description: 'Imaginative scene with mythical elements',
    price: 220,
    imageUrl: '/api/placeholder/400/350',
    category: 'fantasy',
    emoji: '🌟'
  },
  {
    id: 'mountain-landscape',
    title: 'Mountain Vista',
    description: 'Majestic mountain landscape with dramatic lighting',
    price: 190,
    imageUrl: '/api/placeholder/400/350',
    category: 'landscape',
    emoji: '🏔️'
  },
  {
    id: 'ocean-scene',
    title: 'Ocean Serenity',
    description: 'Peaceful coastal scene with waves and seagulls',
    price: 175,
    imageUrl: '/api/placeholder/400/350',
    category: 'landscape',
    emoji: '🌊'
  },
  {
    id: 'wildlife-portrait',
    title: 'Wildlife Portrait',
    description: 'Detailed study of wildlife in natural habitat',
    price: 140,
    imageUrl: '/api/placeholder/400/350',
    category: 'nature',
    emoji: '🦊'
  },
  {
    id: 'geometric-abstract',
    title: 'Geometric Harmony',
    description: 'Modern geometric abstract composition',
    price: 130,
    imageUrl: '/api/placeholder/400/350',
    category: 'abstract',
    emoji: '🔷'
  },
  {
    id: 'mythical-creature',
    title: 'Mythical Creature',
    description: 'Fantasy creature design with intricate details',
    price: 250,
    imageUrl: '/api/placeholder/400/350',
    category: 'fantasy',
    emoji: '🦄'
  },
  {
    id: 'street-art-portrait',
    title: 'Street Art Portrait',
    description: 'Urban portrait with graffiti-inspired elements',
    price: 165,
    imageUrl: '/api/placeholder/400/350',
    category: 'portrait',
    emoji: '🎨'
  }
];

export const categories = [
  { value: 'all' as const, label: 'All Works', count: sketches.length },
  { value: 'portrait' as const, label: 'Portraits', count: sketches.filter(s => s.category === 'portrait').length },
  { value: 'landscape' as const, label: 'Landscapes', count: sketches.filter(s => s.category === 'landscape').length },
  { value: 'nature' as const, label: 'Nature', count: sketches.filter(s => s.category === 'nature').length },
  { value: 'abstract' as const, label: 'Abstract', count: sketches.filter(s => s.category === 'abstract').length },
  { value: 'character' as const, label: 'Characters', count: sketches.filter(s => s.category === 'character').length },
  { value: 'fantasy' as const, label: 'Fantasy', count: sketches.filter(s => s.category === 'fantasy').length },
  { value: 'urban' as const, label: 'Urban', count: sketches.filter(s => s.category === 'urban').length }
];

// Social media links
export const socialLinks = [
  { platform: 'Instagram', url: 'https://www.instagram.com/veersketch/', icon: '📷' },
  { platform: 'LinkedIn', url: '#', icon: '💼' },
  { platform: 'Email', url: 'mailto:veersketch@gmail.com', icon: '✉️' }
];

// Navigation links
export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' }
];
