# DanO CRE Website Requirements

## Project Overview
Professional commercial real estate broker website for DanO CRE (danocre.com).

**Design Inspiration:** [Radian Fluid Demo](https://radian-fluid-demo.squarespace.com/)
- Clean, minimal aesthetic with generous white space
- Professional photography-forward design
- Smooth, elegant interactions
- Monochromatic color scheme
- Purposeful restraint in design elements

---

## Brand Guidelines

### Brand Identity
- **Name:** DanO CRE
- **Domain:** danocre.com
- **Industry:** Commercial Real Estate Brokerage

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Primary Black | `#000000` | Text, headers, primary elements |
| White | `#ffffff` | Backgrounds, inverse text |
| Light Gray | `#d7d7d7` | Borders, subtle backgrounds, dividers |

### Typography
| Usage | Font | Weights |
|-------|------|---------|
| Headings | Poppins | 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold) |
| Body | Inter | 400 (Regular), 500 (Medium) |

### Design Principles
- Generous whitespace between sections
- Typography hierarchy through scale (not color)
- Asymmetrical grids for dynamic compositions
- Image-text pairings with consistent spacing
- Subtle animations (fade, 0.5-1s duration)
- No ornamental elements

---

## Site Structure

### Navigation
- Logo (left-aligned)
- Navigation links: About, Properties, Contact, Ask a Question
- Mobile: Hamburger menu
- Clean, minimal header

### Pages

#### 1. Homepage (`/`)
- **Hero Section**
  - Edge-to-edge full-width image
  - Overlaid statement text about DanO CRE
  - Impactful, dramatic photography

- **Statement Section**
  - Who we are
  - What we do
  - Professional positioning

- **Featured Properties**
  - 3 highlighted properties
  - Image + basic info (address, type)
  - Link to full property page

#### 2. About (`/about`)
- Simple, clean about page
- Professional background
- Experience and expertise
- Personal touch

#### 3. Properties (`/properties`)
- Portfolio-style grid layout
- Property cards with:
  - Property image
  - Address
  - Property type
  - Square footage
  - Price/Rate
- Click opens full property detail page

#### 4. Property Detail (`/properties/[slug]`)
- Full property information
- Image gallery
- Property specifications
- Downloadable PDF flyer
- Contact CTA

#### 5. Contact (`/contact`)
- Contact form
- Direct contact information
- Professional presentation

#### 6. Ask a Question (`/ask`)
- Simple inquiry form
- Quick question submission
- Low-friction engagement

---

## Technical Requirements

### Framework & Stack
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Fonts:** Google Fonts (Poppins, Inter)

### Performance
- Optimized images (Next.js Image component)
- Fast loading times
- Responsive design (mobile-first)
- SEO optimized

### Data Management
- JSON-based property data structure
- Easy to add/edit/remove properties
- Property images in `/public/properties/`
- PDF flyers in `/public/flyers/`

### Property Data Structure
```typescript
interface Property {
  id: string;
  slug: string;
  title: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  type: 'office' | 'retail' | 'industrial' | 'investment' | 'land';
  status: 'available' | 'pending' | 'sold' | 'leased';
  sqft: number;
  price?: number;
  pricePerSqft?: number;
  leaseRate?: number;
  description: string;
  features: string[];
  images: string[];
  flyerPdf?: string;
  featured: boolean;
  createdAt: string;
}
```

### Folder Structure
```
/src
  /app
    /about
    /properties
      /[slug]
    /contact
    /ask
    layout.tsx
    page.tsx
  /components
    /ui
    /layout
    /property
  /data
    properties.json
  /lib
    utils.ts
  /types
    index.ts
/public
  /logo
  /images
  /properties
  /flyers
```

---

## Form Requirements

### Contact Form Fields
- Name (required)
- Email (required)
- Phone (optional)
- Company (optional)
- Message (required)

### Ask a Question Form Fields
- Name (required)
- Email (required)
- Question (required)

---

## Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

---

## Future Considerations
- CMS integration (optional)
- Property search/filter
- Map integration
- Newsletter signup
- Blog/News section
