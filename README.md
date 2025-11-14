# Pixel Goat - Landing Page

A modern, responsive landing page built with Next.js 16, TypeScript, and Tailwind CSS. This project is a conversion of a static HTML page into a fully functional Next.js application.

## Features

- **Fixed Header** with logo and CTA button
- **Hero Section** with compelling headline and call-to-action buttons
- **Brand Logos** showcase section
- **Services Pills** displaying available services
- **Benefits Cards Grid** with 6 key benefits
- **How It Works** section with 4 steps
- **Pricing Plans** with 3 tiers (Standard, Pro, Enterprise)
- **FAQ Accordion** with common questions
- **Footer** with company information and links

## Design System

### Colors
- Background: `#F9F7F3` (cream)
- Text Primary: `#1A1A17` (dark)
- Text Secondary: `#5F5F5F` (gray)
- Accent: `#FF6311` (orange)
- Surface: `#FFFFFF` (white)
- Success: `#5D5FEF` (blue)

### Typography
- Font Family: Inter (Google Fonts)
- Weights: 400, 500, 600, 700, 800

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
lexmont-nextjs/
├── app/
│   ├── globals.css      # Global styles and CSS variables
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main page component
├── components/
│   ├── Header.tsx       # Fixed header with logo
│   ├── Hero.tsx         # Hero section
│   ├── BrandLogos.tsx   # Brand showcase
│   ├── Services.tsx     # Services pills
│   ├── Benefits.tsx     # Benefits cards grid
│   ├── HowItWorks.tsx   # Process steps
│   ├── Pricing.tsx      # Pricing plans
│   ├── FAQ.tsx          # FAQ accordion
│   └── Footer.tsx       # Footer section
└── public/
    └── logo.png         # Company logo
```

## Components

All components are built with:
- **TypeScript** for type safety
- **Tailwind CSS** for utility styling
- **Inline styles** for exact color matches
- **Responsive design** for all screen sizes

## Build

To create a production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

## Technologies Used

- **Next.js 16** - React framework with Turbopack
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Inter Font** - Modern sans-serif typeface

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
