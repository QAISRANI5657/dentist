# SmileCraft Dental — Portfolio Website

A premium one-page dental clinic website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Designed as a portfolio piece to showcase modern healthcare and service-business web development.

## Features

- Fully responsive, mobile-first design
- Smooth scroll navigation with sticky blur navbar
- Framer Motion animations (scroll reveal, carousel, accordion, page loader)
- 11 complete sections: Hero, About, Services, Why Us, Dentist, Booking, Testimonials, Gallery, FAQ, Contact, Footer
- SEO metadata and JSON-LD structured data
- Static export ready for GitHub Pages

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/) icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
```

Static files are output to the `out/` directory.

## Deploy to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**
3. On push to `main`, the workflow builds and deploys automatically
4. Your site will be at `https://<username>.github.io/<repo-name>/`

The workflow sets `NEXT_PUBLIC_BASE_PATH=/<repo-name>` automatically.

### Local build with base path

If your repo is named `dentist`:

```bash
# Windows PowerShell
$env:NEXT_PUBLIC_BASE_PATH="/dentist"; npm run build

# macOS/Linux
NEXT_PUBLIC_BASE_PATH=/dentist npm run build
```

### User/organization site (username.github.io)

For a root domain site, leave `NEXT_PUBLIC_BASE_PATH` empty when building.

## Project Structure

```
app/              # Layout, page, global styles
components/
  layout/         # Navbar, Footer, PageLoader, MobileMenu
  sections/       # Page sections
  ui/             # Reusable UI components
lib/
  constants.ts    # All site content and data
  animations.ts   # Framer Motion variants
  utils.ts        # cn() helper
```

## License

Portfolio demo — fictional clinic for demonstration purposes.
