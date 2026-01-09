# Luminate - Luxury Chandelier E-Commerce Landing Page

A beautiful, minimalist landing page for a luxury lighting and chandelier e-commerce site, built with Next.js 16, TypeScript, and Tailwind CSS v4.

## Design Features

- **Minimalist Aesthetic**: Clean beige (#EDE8E1) background with elegant typography
- **Large Hero Typography**: Impactful headings matching the luxury brand feel
- **Smooth Animations**: Fade-in effects on scroll for engaging user experience
- **Overlapping Elements**: Dramatic lamp element that overlaps sections
- **Responsive Design**: Mobile-first approach with breakpoints for all devices
- **Modern Stack**: Next.js App Router, TypeScript, Tailwind CSS v4

## Components

### 1. Navbar ([Navbar.tsx](components/Navbar.tsx))
- Fixed navigation with search functionality
- Responsive menu for mobile devices
- Links: ABOUT, SHOP, PROJECT, SERVICE

### 2. HeroSection ([HeroSection.tsx](components/HeroSection.tsx))
- Large "DISCOVER OUR JOURNEY" heading
- Two-column layout with chandelier image and brand story
- "REDEFINING EXCELLENCE" tagline
- Product showcase images

### 3. AboutSection ([AboutSection.tsx](components/AboutSection.tsx))
- Small product grid (3 images)
- Large "LIGHTING STRATEGIST" heading
- Overlapping lamp element (positioned to overflow into next section)
- Call-to-action button

### 4. LampSection ([LampSection.tsx](components/LampSection.tsx))
- Newsletter subscription section
- Footer navigation links organized in columns
- Contact information

### 5. Footer ([Footer.tsx](components/Footer.tsx))
- Large "LUMINATE" branding
- Copyright and legal links

## Color Palette

- **Background**: `#EDE8E1` (Warm beige)
- **Text**: `#171717` (Near black)
- **Accents**: Amber/gold tones for lighting elements

## Typography

- **Font**: System font stack (Helvetica Neue, Segoe UI, Arial)
- **Weight**: Light (300) for elegant, airy feel
- **Sizes**:
  - Hero: 5xl - 8xl
  - Section titles: 6xl - 9xl
  - Body: sm - base

## Running the Project

```bash
npm install
npm run dev
```

Visit [http://localhost:3001](http://localhost:3001) (or 3000 if available)

## Build for Production

```bash
npm run build
npm start
```

## Customization

You can easily customize:
- Colors in [globals.css](app/globals.css)
- Replace placeholder images with actual product photos
- Modify text content in each component
- Adjust animations and transitions
- Add more sections as needed

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## License

MIT
