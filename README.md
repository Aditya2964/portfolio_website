# Portfolio Website

A modern portfolio website built with React, Vite, and Tailwind CSS for showcasing skills, projects, experience, certifications, and contact information.

## Features

- Responsive layout optimized for desktop and mobile
- Smooth animations and reveal transitions
- Accessible navigation with skip link and reduced-motion support
- Contact form with Web3Forms-ready submission logic
- Clean dark design with glassmorphism styling
- SEO-friendly meta tags and performance-focused build setup

## Tech Stack

- React 19
- Vite
- Tailwind CSS v4
- ESLint for code quality

## Project Structure

```
portfolio-website/
├── public/             # Static assets and favicon
├── src/                # Application source code
│   ├── assets/         # Image and media files
│   ├── components/     # React UI components
│   ├── hooks/          # Custom hooks
│   ├── App.jsx         # Main app layout
│   ├── index.css       # Global styles and theme tokens
│   └── main.jsx        # App entrypoint
├── index.html          # Vite HTML template
├── package.json        # Project metadata and scripts
└── vite.config.js      # Vite configuration
```

## Getting Started

### Prerequisites

- Node.js 20+ (recommended)
- npm

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the local development URL shown in the terminal.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Notes

- The contact form is configured for `https://api.web3forms.com/submit` and currently contains a placeholder `access_key`. Replace it with your own key before using the form in production.
- The resume link in the navbar currently navigates to the contact section instead of a downloadable PDF, which avoids missing asset issues.

## Customization

- Update `src/index.css` to modify theme colors, fonts, or global styles.
- Edit `src/components/Hero.jsx` to change the hero headline, CTA buttons, or profile visuals.
- Add or remove sections in `src/App.jsx` to tailor the page structure.

## Commands

- `npm run dev` — start the development server
- `npm run build` — compile production assets
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint across the source tree

## License

This repository is available under the MIT License.

