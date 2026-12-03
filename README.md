# TECHVAULT Pakistan — Enterprise IT Equipment Marketplace

A curated hardware marketplace built for Pakistan's enterprise, studio, and data-center teams across **Karachi**, **Lahore**, and **Islamabad** — featuring **PKR** pricing, serial-number screening, direct WhatsApp/concierge inquiries, **IBFT/Raast Escrow**, and **Cash on Delivery (COD)**.

## Key Features

- **12 Hardware Verticals**: Laptops & Notebooks, Desktops, Servers & Workstations, Monitors & Displays, Printers & Scanners, Networking Equipment, Storage Devices, Accessories, Graphics Cards, Processors & Components, UPS & Power Solutions, and Other IT Equipment.
- **Live Search & Condition Filtering**: Instant combobox search suggestions by brand, model, or SKU plus filtering by `New`, `Refurbished`, and `Used`.
- **Technical Inspection, Inquiry & Checkout**: Inspect full hardware specs, message sellers directly, call or WhatsApp the Pakistan Concierge (`030131198765`), or place an order via **TECHVAULT Escrow (IBFT / Raast)** or **Cash on Delivery (COD)**.
- **Multi-Step Seller Listing Flow**: 3-step equipment publishing workflow with draft saving, serial entry, and live card preview.
- **Member & Governance Views**: Saved Watchlist, Seller Dashboard (drafts, inventory, inquiries, orders), and Admin Moderation Queue.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4 (`@theme` design tokens, `Red Hat Display`, `Commissioner`, `Red Hat Mono`)
- **State Persistence**: Browser `localStorage`

## Quick Start

See the full step-by-step guide in [`SETUP.md`](./SETUP.md).

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:3000` in your browser.

## Screenshots

Run `npm run screenshots` (see [`SETUP.md`](./SETUP.md#step-3-capture-website-screenshots-for-github)) to generate live PNG screenshots in `docs/screenshots/`, then uncomment the preview links below before pushing to GitHub:

<!--
### Homepage & Hero (Pakistan Region)
![TECHVAULT Pakistan Hero](docs/screenshots/01-hero-pakistan.png)

### Featured Equipment & 12 Categories
![TECHVAULT Featured & Categories](docs/screenshots/02-featured-and-categories.png)

### Hardware Inspection, WhatsApp Concierge & COD/Escrow Checkout
![TECHVAULT Inspection & Checkout](docs/screenshots/03-inspection-escrow-modal.png)
-->

## Pakistan Concierge Contact

- **Phone / WhatsApp**: `030131198765`
- **Email**: `concierge@techvault.pk`
- **Hubs**: Karachi · Lahore · Islamabad
