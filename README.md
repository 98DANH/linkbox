# LinkBox

[English](./README.md) | [Español](./README.es.md)

A fast, lightweight, and customizable **link-in-bio** and personal profile template inspired by **Gravatar** and **Linktree**, built with **Astro** and **vanilla CSS** (native CSS nesting, zero extra UI frameworks).

## Features

- **Centralized configuration:** Edit only [`src/custom.ts`](src/custom.ts) (TypeScript types are separated in [`src/types.ts`](src/types.ts)).
- **Gravatar-inspired theme system:** Choose from 8 presets (`classic`, `mocha`, `mint`, `mustard`, `midnight`, `molten-gold`, `earth`, `cyber`) or `custom` with 3 colors (`background`, `surface`, `accent`).
- **Flexible page background:** Automatic priority fallback (`color` → `image` → `gradient`).
- **Adaptive profile header:** Custom banner image, blurred & zoomed avatar fallback, or clean card top.
- **Automatic social bar:** Just enter your username (no `@`) or URL; monochrome SVG icons and profile links are generated automatically.
- **Action modals:** Native `<dialog>` modals for **Share** (social links + copy URL), **Contact** (WhatsApp & Email), and **Wallet / Donations**.
- **Reorderable sections:** Toggle visibility and reorder `links`, `photos`, `verifiedAccounts`, and `interests` using CSS Flexbox `order`.
- **Automatic OpenGraph previews:** Link cards fetch `og:image` at build time, and your profile's own OpenGraph card (`/open-graph/profile.png`) is generated dynamically with `astro-og-canvas`.
- **Astro Fonts API:** Preconfigured in `astro.config.mjs` (`Anton` for headings and `Josefin Sans` for body text).
- **Standalone 404 mini-game:** Includes an independent Galaga-style HTML5 `<canvas>` game on `/404`.

## Quick Start

Create a new project from this template:

```bash
npm create astro@latest -- --template 98DANH/linkbox
```

Or clone and run locally:

```bash
git clone https://github.com/98DANH/linkbox.git
cd linkbox
npm install
npm run dev
```

## Customization

1. **Profile, colors, social links & sections:** Edit [`src/custom.ts`](src/custom.ts).
2. **Favicons:** Replace the files inside `public/favicon/` (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `site.webmanifest`).
3. **Profile image & photos:** Place your images in `public/` and reference them from `/` (e.g. `"/profile.png"`).
4. **Fonts:** Update `fonts` in [`astro.config.mjs`](astro.config.mjs) (`--title-font` and `--text-font`).

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Installs dependencies |
| `npm run dev` | Starts local dev server at `localhost:4321` |
| `npm run build` | Builds your production site to `./dist/` |
| `npm run preview` | Previews your build locally before deploying |

## Project Structure

```text
public/
  favicon/         # Favicons and site.webmanifest
  Social/          # Verification badge and social assets
  profile.png      # Default avatar image
src/
  components/
    blocks/        # Reusable atomic blocks (SocialIcon)
    head/          # Metas, OpenGraph, Favicons, Astro Fonts imports
    header/        # Banner, Avatar, ProfileInfo, SocialBar, ActionButtons
    main/          # LinksSection, PhotosSection, VerifiedAccountsSection, InterestsSection
    footer/        # Footer with copyright and license
  layouts/
    Base.astro     # Main HTML layout and CSS theme variables
  pages/
    open-graph/    # Dynamic OG image route (astro-og-canvas)
    index.astro    # Main entry page
    404.astro      # Standalone Galaga 404 mini-game
  utils/           # Social link resolver & OpenGraph fetcher
  custom.ts        # User-facing configuration variables
  types.ts         # TypeScript interfaces
```

## License

Copyright (c) 2026 Dany Heredia ([98DANH](https://github.com/98DANH)).

Licensed under **Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)**. See [`LICENSE`](LICENSE) for details.
