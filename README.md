# Royal Wedding Invitation

Luxury, mobile-first Indian wedding invitation built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, Swiper, Lucide React, React Intersection Observer, and React Confetti.

## Features

- Royal Indian wedding visual language with gold, maroon, cream, and dark brown
- Loading screen with `।। श्री गणेशाय नमः ।।`
- Step-based cinematic invitation flow
- Music play/pause with remote audio fallback and synthesized ambience fallback
- Animated couple section with countdown timer
- Family blessings cards
- Vertical animated ceremony timeline with Google Maps buttons
- Final thank-you page with confetti, fireworks, sharing, saving, calling, and WhatsApp actions
- Responsive, SEO-ready, and Vercel-friendly

## Setup

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Folder Structure

```txt
app/
components/
data/
hooks/
public/
utils/
```

## Editable Data

All invitation content lives in [`data/wedding.ts`](./data/wedding.ts), including:

- Bride and groom names
- Wedding date
- Family name
- Venue details
- Dress codes
- Google Maps link
- Phone numbers
- Music URL
- Timeline items
- Images

## Image Fallbacks

The app uses royalty-free online images from Unsplash / Pexels / Pixabay sources by default, so it does not depend on local photo files.

## Deploy on Vercel

1. Push this folder to a Git repository.
2. Import the project into Vercel.
3. Keep the default framework setting as Next.js.
4. Deploy.

No additional code changes should be required.
