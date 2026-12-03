import { PAKISTAN_CONTACT_NUMBER, PAKISTAN_WHATSAPP_URL } from '../data/catalog';
import { ActiveOverlayView } from '../types/marketplace';

interface TrustAndCtaSectionsProps {
  onOpenOverlay: (view: ActiveOverlayView) => void;
  onJumpToSection: (sectionId: string) => void;
}

export function HowItWorksAndTrustSection() {
  return (
    <section id="how-it-works" className="py-section-sm lg:py-section-lg bg-light-surface">
      <div className="max-w-[1320px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-secondary uppercase tracking-wider">
              Streamlined Workflow
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
              How TECHVAULT Works
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div className="p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-start gap-gutter-md">
              <span className="material-symbols-outlined text-headline-md text-light-secondary shrink-0" aria-hidden="true">
                post_add
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Publish Verified Equipment
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Submit model numbers, serial diagnostics, and studio photos through our multi-step listing flow.
                </p>
              </div>
            </div>

            <div className="p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-start gap-gutter-md">
              <span className="material-symbols-outlined text-headline-md text-light-secondary shrink-0" aria-hidden="true">
                forum
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Direct Seller Inquiry
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Inspect full technical specs and connect with our Pakistan desk on{' '}
                  <a href={`tel:${PAKISTAN_CONTACT_NUMBER}`} className="font-mono text-light-secondary underline">
                    {PAKISTAN_CONTACT_NUMBER}
                  </a>{' '}
                  or WhatsApp.
                </p>
              </div>
            </div>

            <div className="p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-start gap-gutter-md">
              <span className="material-symbols-outlined text-headline-md text-light-secondary shrink-0" aria-hidden="true">
                local_shipping
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Insured Nationwide Dispatch
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Track insured air cargo across Karachi, Lahore, and Islamabad with IBFT Escrow or Cash on Delivery.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-secondary uppercase tracking-wider">
              Enterprise Assurance
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
              Trust &amp; Safety
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
            <article className="h-full flex flex-col gap-gutter-sm p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
              <span className="material-symbols-outlined text-headline-md text-light-secondary" aria-hidden="true">
                verified_user
              </span>
              <h3 className="font-headline text-title-md text-light-on-surface">
                Identity &amp; KYB Checks
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Business and individual sellers undergo CNIC/NTN &amp; KYB verification before publishing listings.
              </p>
            </article>

            <article className="h-full flex flex-col gap-gutter-sm p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
              <span className="material-symbols-outlined text-headline-md text-light-secondary" aria-hidden="true">
                qr_code_scanner
              </span>
              <h3 className="font-headline text-title-md text-light-on-surface">
                Serial Screening
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Hardware serial numbers are cross-checked against manufacturer and enterprise loss registries.
              </p>
            </article>

            <article className="h-full flex flex-col gap-gutter-sm p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
              <span className="material-symbols-outlined text-headline-md text-light-secondary" aria-hidden="true">
                shield_lock
              </span>
              <h3 className="font-headline text-title-md text-light-on-surface">
                Escrow &amp; COD Protection
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Buyer funds remain protected via IBFT/Raast Escrow until equipment arrives and passes power-on inspection.
              </p>
            </article>

            <article className="h-full flex flex-col gap-gutter-sm p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
              <span className="material-symbols-outlined text-headline-md text-light-secondary" aria-hidden="true">
                gavel
              </span>
              <h3 className="font-headline text-title-md text-light-on-surface">
                Moderated Exchange
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Dedicated admin moderation reviews flagged listings and enforces strict hardware accuracy.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SellCtaBand({ onOpenSell }: { onOpenSell: () => void }) {
  return (
    <section id="sell-cta" className="py-section-sm bg-light-surface-container-low border-t border-light-outline-variant">
      <div className="max-w-[1320px] mx-auto px-page-margin">
        <div className="rounded-lg bg-obsidian text-on-obsidian p-gutter-xl lg:p-section-sm border border-dark-outline-variant flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
              Recover Capital on Idle Infrastructure
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-obsidian text-balance">
              Turn surplus enterprise hardware into liquidity.
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Publish individual workstations or bulk server racks across Pakistan in minutes with draft saving, live preview, and full listing management.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSell}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-label text-label-lg hover:bg-dark-secondary transition-colors shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              add_circle
            </span>
            <span>Post Equipment Ad</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export function Footer({ onOpenOverlay, onJumpToSection }: TrustAndCtaSectionsProps) {
  return (
    <footer className="bg-obsidian text-on-obsidian border-t border-dark-outline-variant">
      <div className="max-w-[1320px] mx-auto px-page-margin py-section-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <span className="font-display text-title-lg text-on-obsidian tracking-wider">TECHVAULT</span>
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            Pakistan luxury IT equipment marketplace for enterprises, studios, and hardware specialists.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <span className="font-label text-label-md text-accent uppercase tracking-wider">Marketplace</span>
          <button
            type="button"
            onClick={() => onOpenOverlay('browse')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-obsidian cursor-pointer"
          >
            Buy Equipment
          </button>
          <button
            type="button"
            onClick={() => onOpenOverlay('sell')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-obsidian cursor-pointer"
          >
            Sell Your Equipment
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('categories')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-obsidian cursor-pointer"
          >
            All 12 Categories
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('how-it-works')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-obsidian cursor-pointer"
          >
            Trust &amp; Verification
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <span className="font-label text-label-md text-accent uppercase tracking-wider">Accounts</span>
          <button
            type="button"
            onClick={() => onOpenOverlay('auth')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-obsidian cursor-pointer"
          >
            Login / Register
          </button>
          <button
            type="button"
            onClick={() => onOpenOverlay('seller-dashboard')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-obsidian cursor-pointer"
          >
            Seller Dashboard
          </button>
          <button
            type="button"
            onClick={() => onOpenOverlay('watchlist')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-obsidian cursor-pointer"
          >
            Saved Watchlist
          </button>
          <button
            type="button"
            onClick={() => onOpenOverlay('admin-moderation')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-obsidian cursor-pointer"
          >
            Admin Moderation
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <span className="font-label text-label-md text-accent uppercase tracking-wider">Contact &amp; Legal</span>
          <a
            href={`tel:${PAKISTAN_CONTACT_NUMBER}`}
            className="font-mono text-mono-sm text-on-obsidian hover:text-accent transition-colors tabular-nums"
          >
            Tel: {PAKISTAN_CONTACT_NUMBER}
          </a>
          <a
            href={PAKISTAN_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-mono-sm text-accent hover:underline"
          >
            WhatsApp: {PAKISTAN_CONTACT_NUMBER}
          </a>
          <span className="font-mono text-mono-sm text-dark-on-surface-variant">concierge@techvault.pk</span>
          <span className="font-body text-body-sm text-dark-on-surface-variant">Karachi · Lahore · Islamabad</span>
          <span className="font-body text-body-sm text-dark-outline">© 2026 TECHVAULT Pakistan Exchange</span>
        </div>
      </div>
    </footer>
  );
}
