# DanO CRE Development Guidelines

## Project Overview
Commercial real estate broker website for DanO CRE built with Next.js, TypeScript, and Tailwind CSS.

## Quick Start
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Fonts:** Poppins (headings), Inter (body)

## Project Structure
```
/src
  /app              # Next.js App Router pages
  /components       # React components
    /ui             # Reusable UI components
    /layout         # Layout components (Header, Footer)
    /property       # Property-related components
  /data             # JSON data files
  /lib              # Utility functions
  /types            # TypeScript type definitions
/public
  /logo             # Brand assets
  /images           # General images
  /properties       # Property images
  /flyers           # Property PDF flyers
```

## Design System

### Colors
Use Tailwind custom colors defined in `tailwind.config.ts`:
- `text-black` / `bg-black` - Primary black (#000000)
- `text-white` / `bg-white` - White (#ffffff)
- `text-gray-light` / `bg-gray-light` - Light gray (#d7d7d7)

### Typography
- Headings: `font-heading` (Poppins)
- Body: `font-body` (Inter)

### Spacing
Follow generous whitespace principles:
- Section padding: `py-16 md:py-24 lg:py-32`
- Container max-width: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`

## Component Guidelines

### Naming Conventions
- Components: PascalCase (`PropertyCard.tsx`)
- Utilities: camelCase (`formatPrice.ts`)
- Types: PascalCase with `I` prefix for interfaces (`IProperty`)

### Component Structure
```tsx
// components/ui/Button.tsx
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}

export function Button({ children, variant = 'primary', onClick }: ButtonProps) {
  return (
    <button
      className={cn(
        'px-6 py-3 font-medium transition-colors',
        variant === 'primary' && 'bg-black text-white hover:bg-gray-800',
        variant === 'secondary' && 'bg-white text-black border border-black hover:bg-gray-100'
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

## Property Management

### Adding a New Property
1. Add property data to `/src/data/properties.json`
2. Add property images to `/public/properties/[slug]/`
3. Add PDF flyer to `/public/flyers/[slug].pdf` (optional)

### Property Data Structure
```json
{
  "id": "unique-id",
  "slug": "url-friendly-slug",
  "title": "Property Name",
  "address": {
    "street": "123 Main St",
    "city": "Portland",
    "state": "OR",
    "zip": "97201"
  },
  "type": "office",
  "status": "available",
  "sqft": 5000,
  "price": 1500000,
  "description": "Property description...",
  "features": ["Feature 1", "Feature 2"],
  "images": ["image1.jpg", "image2.jpg"],
  "flyerPdf": "property-flyer.pdf",
  "featured": true
}
```

## Code Style

### TypeScript
- Use strict type checking
- Define interfaces for all props and data structures
- Avoid `any` type

### Tailwind CSS
- Use custom color palette (don't hardcode colors)
- Follow mobile-first responsive design
- Use consistent spacing scale

### Images
- Use Next.js `Image` component for optimization
- Provide alt text for accessibility
- Use appropriate image sizes

## Commands
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Git Workflow
- Commit messages: Use conventional commits
  - `feat:` New feature
  - `fix:` Bug fix
  - `style:` Styling changes
  - `refactor:` Code refactoring
  - `docs:` Documentation updates

## Key Files
- `REQUIREMENTS.md` - Full project requirements
- `tailwind.config.ts` - Tailwind configuration with custom colors
- `src/app/layout.tsx` - Root layout with fonts
- `src/data/properties.json` - Property data
- `src/types/index.ts` - TypeScript type definitions

## Design Reference
Inspired by [Radian Fluid Demo](https://radian-fluid-demo.squarespace.com/):
- Clean, minimal aesthetic
- Generous whitespace
- Photography-forward
- Subtle animations
- Monochromatic palette
