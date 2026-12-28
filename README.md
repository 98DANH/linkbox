# LinkBox

[English](./README.md) | [Español](./README.es.md)

A fast, lightweight, and customizable **link-in-bio** and personal profile template inspired by **Gravatar** and **Linktree**, built with **Astro** and **vanilla CSS** (native CSS nesting, zero extra UI frameworks).

## Features

- **Centralized configuration:** You only need to edit one file: **`src/custom.ts`**.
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

## How to Customize (`src/custom.ts`)

You don't need to touch HTML or CSS. To personalize your page:

1. Open the **`src`** folder in your project.
2. Open the file **`custom.ts`** (`src/custom.ts`).
3. Edit the values inside `defaultConfig` and save the file.

### What each option in `src/custom.ts` does

| Section | Option | What it does |
| :--- | :--- | :--- |
| **`meta`** | `lang`, `title`, `description`, `keywords`, `author`, `themeColor`, `ogImage`, `robots` | Controls browser tab title, Google search description, mobile browser bar color, and social sharing metadata. |
| **`theme`** | `preset`, `custom` (`background`, `surface`, `accent`) | Choose one of the 8 built-in presets or `"custom"` to set your own 3 colors: page background, card surface, and accent color. |
| **`background`** | `color`, `image`, `gradient` | Overrides the page background in priority order: solid `color` → `image` (from `public/`, e.g. `"/bg.jpg"`) → CSS `gradient`. Leave empty (`""`) to use `theme`. |
| **`avatar`** | `"/profile.png"` | Path to your profile photo. Put your image in `public/` and reference it starting with `/` (e.g. `"/my-photo.jpg"`). |
| **`header`** | `showAvatarBackground`, `image` | Top banner of your profile card. If `image` is set (e.g. `"/banner.jpg"`), it shows that image. If empty and `showAvatarBackground` is `true`, it blurs and zooms your avatar. If `false`, no banner is shown. |
| **`profile`** | `name` *(required)*, `role`, `location`, `bio`, `verified` | Your display name, job title/subtitle, city, short bio, and verified badge (`true`/`false`, shown when at least one social network is active). |
| **`social`** | `threads`, `linkedin`, `github`, `instagram`, `twitter`, `facebook`, `tiktok`, `twitch`, `telegram`, `whatsapp` | Enter only your username (without `@`) or full URL. Leave empty (`""`) or delete the ones you don't use. Icons and links are built automatically. |
| **`actions`** | `share`, `contact`, `contactInfo` (`whatsapp`, `email`), `wallet`, `donationUrl` | Enables action buttons under your bio: **Share** modal, **Contact** modal (WhatsApp/Email), and **Wallet** modal (custom donation link). |
| **`sections`** | `links`, `photos`, `verifiedAccounts`, `interests` | Controls each section's display order (`order: 1, 2, 3, 4`) and visibility (`visible: true` or `false`). |
| **`links`** | `url`, `name`, `description` | Featured links list. Preview images are fetched automatically from each site's OpenGraph metadata. |
| **`photos`** | `src`, `alt` | Photo gallery items. Place images in `public/` and reference them with `/` (e.g. `"/gallery/1.jpg"`). |
| **`verifiedAccounts`** | `name`, `label`, `url`, `verified` | List of verified accounts. If left empty (`[]`) and `visible: true`, it automatically uses the networks from `social`. |
| **`interests`** | `["tag1", "tag2"]` | Simple list of interest tags/chips. |

### Minimal `src/custom.ts` Template (Copy & Paste)

If you want to start from scratch with the bare minimum, replace the contents of **`src/custom.ts`** with this:

```ts
import type { SiteConfig } from './types';

export const defaultConfig: SiteConfig = {
  meta: {
    lang: "en",
    title: "Your Name",
    description: "My personal links and profile page.",
    author: "Your Name",
  },
  theme: {
    preset: "midnight",
    custom: {
      background: "#0e0e0e",
      surface: "#0f1423",
      accent: "#009331",
    },
  },
  background: {
    color: "",
    image: "",
    gradient: "",
  },
  avatar: "/profile.png",
  header: {
    showAvatarBackground: true,
    image: "",
  },
  profile: {
    name: "Your Name",
    role: "Your Role or Title",
    bio: "A short bio about yourself.",
    verified: true,
  },
  social: {
    github: "your-username",
    instagram: "your.user",
  },
  actions: {
    share: true,
    contact: false,
    wallet: false,
  },
  sections: {
    links: { order: 1, visible: true },
    photos: { order: 2, visible: false },
    verifiedAccounts: { order: 3, visible: false },
    interests: { order: 4, visible: false },
  },
  links: [
    {
      url: "https://example.com",
      name: "My Website",
      description: "Short description of this link.",
    },
  ],
  photos: [],
  verifiedAccounts: [],
  interests: [],
};

export default defaultConfig;
```

### Other Files You Can Customize

- **Favicons:** Replace the files inside `public/favicon/` (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `site.webmanifest`).
- **Fonts:** Update `fonts` in [`astro.config.mjs`](astro.config.mjs) (`--title-font` and `--text-font`).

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
