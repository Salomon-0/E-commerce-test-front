# E-Commerce Frontend

A modern, responsive React application built with TypeScript and Vite for optimal performance.

## 🎨 UI/UX Design

### Layout Approach

The frontend uses a **component-based architecture** with:

- **CSS Grid** for responsive product listings
- **Flexbox** for internal component layouts
- **Tailwind CSS** for consistent design system
- **Mobile-first** responsive breakpoints

### Responsiveness Considerations

- **Adaptive grid**: 1 column (mobile) → 2 columns (tablet) → 3-4 columns (desktop)
- **Touch-optimized** buttons and interactions
- **Optimized images** with lazy loading and proper aspect ratios
- **Accessible design** with keyboard navigation and screen readers
- **Performance-focused** with code splitting and efficient re-renders

## ✨ Key Features

### Product Card Component

- **High-quality images** with fallback placeholders
- **Variant selection** dropdowns for size, color, etc.
- **Stock management** with real-time availability
- **Add to Cart** with loading states and error handling
- **Price display** with variant pricing support
- **Category badges** and stock indicators

### Shopping Experience

- **Smart filtering** by category with URL persistence
- **Search functionality** across product names and descriptions
- **Shopping cart** with persistent local storage
- **Real-time updates** for stock and pricing
- **Optimistic UI** for smooth user experience

## 🛠 Tech Stack

- **React 18** with TypeScript for type safety
- **Vite** for lightning-fast development and builds
- **Tailwind CSS** for utility-first styling
- **Context API** for state management
- **Axios** for API communication
- **Lucide React** for beautiful icons

## 🚀 Performance

- **Lazy loading** for images and components
- **Efficient rendering** with React best practices
- **Optimized bundle** with Vite's tree shaking
- **Responsive images** for different screen sizes
- **Local state persistence** for cart data

## 🔧 Development

```bash
npm install
npm run dev
```

The application connects to the backend API for product data and provides a seamless shopping experience across all devices.
