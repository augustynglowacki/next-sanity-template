# Next.js + Sanity Template by Augustyn Glowacki

Production-ready template built with Next.js and Sanity CMS.

## Why This Template?

### The Hybrid Page Sections Solution
This template solves a common CMS problem. Usually, pages are built with sections whose content can be either inline (unique to each page) or referenced (shared across pages).

The Problem:
- **Inline (value-only) sections**: Easy to duplicate pages, but nightmare to keep shared content (like logos or testimonials) in sync across multiple pages
- **Reference-only sections**: Shared content stays in sync, but duplicating a page will sooner or later result in accidentally editing content that was meant to be unique for another page.

This template offers a third way: **hybrid sections** that can be either inline (unique to each page) or reused (shared across pages), chosen individually for each section instance. This allows for safe page duplication and centralized updates without surprises, as editors have complete control over what's shared and what's unique.

### How It Works
The system is powered by custom proxy utilities that intelligently handle the switching between inline and referenced content:

Content editors see a clear indication of whether each section is inline or reused directly in the Sanity Studio interface. A simple toggle lets them switch between modes, and reused sections show a 🔄 indicator for instant recognition.

The result?
- Safe page duplication without unexpected content coupling
- Centralized management of shared content with clear intent
- No more surprises when editing affects multiple pages

### Key File Locations
- `apps/studio/utils/create-section-proxy.ts`: Core proxy utility that adds `isReusedContent` + `reusedContent` fields
- `apps/studio/utils/prepare-module-preview.ts`: Helper to build consistent Studio list preview titles/subtitles and the 🔄 reused indicator
- `apps/studio/schemas/sections/*-section/*-section.proxy.ts`: Section proxies used on pages
- `apps/studio/schemas/sections/*-section/*-section.schema.ts`: Reusable section documents
- `apps/frontend/lib/sanity/queries/sections/*-section/*-section.fragment.ts`: Frontend GROQ fragments matching Studio schemas
- `apps/frontend/lib/sanity/queries/sections/*-section/*-section.proxy.ts`: Frontend section proxies (handle reused vs inline)

## Other Key Features

- ⚡️ **Force-Static + On-Demand Revalidation** - Optimal performance with instant updates triggered by Sanity webhooks on content Publish/Unpublish events.
- 🎨 **Visual Editing** - Edit content directly on your website through Sanity's Presentation Tool.
- 🔄 **Automated Dataset Backups** - Weekly automated backups to the `backups` branch.
- ✨ **Reveal on Scroll** - Reveal elements on scroll without heavy external libraries.

## Documentation

For comprehensive development guidelines, component usage, and section creation instructions, see [`.cursor/rules/modules.mdc`](.cursor/rules/modules.mdc).

## Tech Stack

- **Frontend**: Next.js, React, TypeScript
- **CMS**: Sanity
- **Styling**: Tailwind + CSS Modules (@apply directives)
- **Build System**: Turborepo

## Environment Variables

### Turborepo Configuration
- Server-side environment variables must be listed in `turbo.json` under the `build.env` array
- `NEXT_PUBLIC_*` variables are automatically handled by Next.js and don't need to be listed in `turbo.json`
- Note: Only the frontend app requires environment variables in `turbo.json` as Sanity Studio is deployed using `sanity deploy` CLI command (`pnpm sanity:deploy` when running from root) not through the build process

## Project Structure

This is a Turborepo monorepo with two main applications. All scripts can be run from root (e.g., `pnpm sanity:deploy`):

### Sanity Studio (`/apps/studio`)

The CMS backend built with Sanity:

```
/apps/studio/
├── schemas/           # Content type definitions
│   ├── shared-elements/ # Reusable field components
│   │   ├── description-component.ts    # Rich text field
│   │   ├── headline-with-highlight-component.ts  # Title with highlight
│   │   ├── icon-component.ts          # Icon selector
│   │   ├── link-component.ts          # Link/button field
│   │   ├── section-id.ts              # Section anchor ID
│   │   └── section-styles.ts          # Section spacing controls
│   ├── collections/   # Reusable content types
│   │   ├── footer.ts      # Global footer
│   │   ├── header.ts      # Global header
│   │   ├── site-settings.ts  # Site configuration
│   │   └── speaker.ts     # Speaker profiles
│   ├── page-templates/ # Document schemas
│   │   └── page.ts     # Standard page template
│   └── sections/     # Section schemas with reusable fragments
│       ├── hero-section/
│       │   ├── hero-section.proxy.ts        # Section entry point with 'createSectionProxy' utility
│       │   └── hero-section.schema.ts # Section schema
│       ├── about-section/
│       ├── cta-section/
│       └── etc...
├── plugins/          # Studio customizations
│   └── icon-picker/  # Custom icon selector
├── desk-structure.ts # Studio navigation/organization
└── backups/         # Dataset backup storage
```

### Next.js Frontend (`/apps/frontend`)

The frontend application built with Next.js:

```
/apps/frontend/
├── app/             # Next.js App Router
│   ├── api/         # API endpoints
│   │   ├── backup/  # Dataset backup handler
│   │   └── revalidate-all/  # Content revalidation
│   ├── [[...slug]]/      # Dynamic page routes (with catch-all, index page is at /)
│   └── layout.tsx   # Root layout (fonts, providers)
├── components/      # React components
│   ├── elements/    # Base UI components
│   │   ├── accordion/   # Expandable sections
│   │   ├── button/      # Button/link wrapper
│   │   ├── heading/     # Text headings (h1-h6)
│   │   ├── icon/        # Icon system
│   │   ├── image/       # Next.js Image wrapper
│   │   ├── link/        # Next.js Link wrapper
│   │   ├── paragraph/   # Text blocks
│   │   └── reveal-on-scroll/  # Scroll animations
│   ├── modules/     # Page sections
│   │   ├── two-column-content-section/
│   │   ├── cta-section/
│   │   ├── footer/
│   │   ├── header/
│   │   └── hero-section/
│   ├── portable-text-elements/  # Sanity rich text
│   │   ├── description/         # Text blocks
│   │   └── headline-with-highlight/  # Titles
│   └── templates/   # Layout templates
├── lib/
│   ├── metadata/    # SEO helpers
│   └── sanity/      # CMS integration
│       ├── client.ts   # Sanity client
│       ├── queries.ts  # GROQ exports
│       └── queries/    # GROQ fragments and queries
│           ├── shared-elements/  # Field fragments
│           ├── collections/      # Document queries
│           ├── page-templates/   # Page queries
│           └── sections/         # Section queries
│               ├── cta-section/
│               │   ├── cta-section.fragment.ts
│               │   └── cta-section.proxy.ts
│               ├── hero-section/
│               │   ├── hero-section.fragment.ts
│               │   └── hero-section.proxy.ts
└── types/          # TypeScript definitions
```

## License

All Rights Reserved - See [LICENSE](LICENSE) for details.

## Contact

Augustyn Glowacki - [augustyndev@gmail.com](mailto:augustyndev@gmail.com)

## Quick Start

```bash
# Install all dependencies
pnpm install

# Install package in specific workspace
pnpm workspace next-sanity-template-frontend add package-name
pnpm workspace next-sanity-template-studio add package-name

# Development
pnpm dev                  # Start both Next.js and Sanity Studio
pnpm build                # Build only frontend
pnpm start                # Start frontend production server

# Sanity Studio Commands
pnpm sanity:deploy              # Deploy Sanity Studio
pnpm sanity:deploy-graphql      # Deploy Sanity GraphQL API
pnpm sanity:dataset:export      # Export production dataset
pnpm sanity:dataset:export-staging      # Export staging dataset
pnpm sanity:dataset:delete-staging      # Delete staging dataset
pnpm sanity:dataset:import-to-staging   # Import to staging dataset
pnpm sanity:dataset:import-to-production # Import to production dataset
```

The Next.js app runs on [http://localhost:3000](http://localhost:3000)  
Sanity Studio runs on [http://localhost:3333](http://localhost:3333)

## Automated Backups

The project includes an automated backup system for Sanity datasets:

- Weekly backups on Sunday at midnight UTC via GitHub Actions
- Backups stored in `studio/backups/` on the `backups` branch
- Automatic retention policy (keeps only 3 most recent backups)
- Manual trigger available in GitHub Actions

### Setup Backups

1. Generate a GitHub token with these permissions:

   - Repository: Select this repository only
   - Permissions needed:
     - Contents: Read and write (for creating/deleting backups)
     - Metadata: Read-only

2. Add environment variables in Vercel:

   ```
   GITHUB_TOKEN=your_github_token
   BACKUP_WEBHOOK_SECRET=your_secret_key
   SANITY_BACKUP_TOKEN=your_sanity_token
   ```

3. Add secrets in GitHub (Settings > Secrets and variables > Actions):
   ```
   BACKUP_URL=https://your-domain.com/api/backup
   BACKUP_WEBHOOK_SECRET=same_secret_as_above
   ```

Backups can be triggered manually from the Actions tab in GitHub or via API endpoint:

```
GET https://your-domain.com/api/backup?secret=your_secret_key
```

The system automatically maintains storage efficiency by keeping only the 3 most recent backups and removing older ones.