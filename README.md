# Sketch Studio - Modern Art Portfolio

A modern, responsive Next.js portfolio website for a sketch artist, featuring smooth animations, shopping cart functionality, and a beautiful purple gradient aesthetic.

![Sketch Studio Preview](https://via.placeholder.com/800x400/667eea/ffffff?text=Sketch+Studio+Preview)

## 🚀 Features

### Core Functionality
- **Next.js 14+ with App Router** - Modern React framework with server-side rendering
- **TypeScript** - Full type safety throughout the application
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Smooth Animations** - Framer Motion for page transitions and interactions

### Gallery & Shopping
- **Interactive Gallery** - Filter by category, search functionality
- **Shopping Cart** - Persistent cart with localStorage
- **Modal Lightbox** - Detailed view for each artwork
- **Category Filtering** - Portrait, Landscape, Nature, Abstract, Character, Fantasy, Urban

### User Experience
- **Loading States** - Skeleton screens for better perceived performance
- **SEO Optimized** - Proper metadata, Open Graph tags, structured data
- **Accessibility** - ARIA labels, keyboard navigation, screen reader support
- **Performance** - Optimized images, lazy loading, code splitting

### Technical Features
- **State Management** - Zustand for global state (cart, filters, modal)
- **Form Handling** - Contact form with validation
- **API Routes** - Dynamic placeholder image generation
- **Component Architecture** - Reusable, modular components

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Icons**: Emoji + Custom SVG
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
sketch-portfolio/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   │   └── placeholder/   # Dynamic placeholder images
│   │   ├── about/             # About page
│   │   ├── cart/              # Shopping cart page
│   │   ├── contact/           # Contact page
│   │   ├── gallery/           # Gallery page
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   │   ├── About.tsx          # About section
│   │   ├── Footer.tsx         # Site footer
│   │   ├── Gallery.tsx        # Gallery with filtering
│   │   ├── Hero.tsx           # Hero section
│   │   ├── Navbar.tsx         # Navigation bar
│   │   ├── SketchCard.tsx     # Individual sketch card
│   │   ├── SketchModal.tsx    # Modal lightbox
│   │   ├── SkeletonCard.tsx   # Loading skeleton
│   │   └── index.ts           # Component exports
│   └── lib/                   # Utilities and data
│       ├── data.ts            # Sketch data and constants
│       ├── store.ts           # Zustand store
│       └── types.ts           # TypeScript interfaces
├── public/                    # Static assets
├── package.json
├── tailwind.config.ts
├── next.config.ts
└── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20.9.0 or later
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/sketch-portfolio.git
   cd sketch-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Adding New Sketches
Edit `src/lib/data.ts` to add new sketch data:

```typescript
{
  id: 'new-sketch',
  title: 'New Sketch Title',
  description: 'Description of the sketch',
  price: 150,
  imageUrl: '/path/to/image.jpg', // Replace emoji with actual image
  category: 'portrait',
  emoji: '🎨', // Temporary placeholder
  featured: true // Optional
}
```

### Changing Colors
Update the Tailwind color palette in `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#f0f9ff',
        600: '#667eea',
        700: '#5a6fd8',
        800: '#4c5fd5',
      }
    }
  }
}
```

### Modifying Animations
Adjust Framer Motion animations in component files:

```typescript
const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};
```

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

Key responsive features:
- Collapsible navigation menu on mobile
- Grid layouts that adapt to screen size
- Touch-friendly buttons and interactions
- Optimized typography scaling

## 🔍 SEO & Performance

### SEO Features
- Dynamic meta tags for each page
- Open Graph tags for social sharing
- Structured data markup
- Semantic HTML elements
- Optimized images with Next.js Image component

### Performance Optimizations
- Server-side rendering with Next.js
- Image optimization and lazy loading
- Code splitting and dynamic imports
- Efficient state management
- Minimal bundle size with tree shaking

## 🛒 Shopping Cart Features

- **Persistent Storage**: Cart data saved in localStorage
- **Real-time Updates**: Live cart total and item count
- **Quantity Controls**: Increase/decrease item quantities
- **Remove Items**: Easy item removal
- **Empty State**: Helpful messaging when cart is empty

## 🎭 Animation Features

- **Page Transitions**: Smooth route transitions
- **Hover Effects**: Interactive card animations
- **Loading States**: Skeleton screens during data fetching
- **Modal Animations**: Smooth lightbox transitions
- **Staggered Animations**: Sequential element reveals

## 📞 Contact Form

The contact form includes:
- Input validation
- Success/error states
- Responsive design
- Accessibility features

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Other Platforms
The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Original design inspiration from the provided HTML prototype
- Icons and emojis from various open sources
- Framer Motion for smooth animations
- Next.js team for the amazing framework

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS