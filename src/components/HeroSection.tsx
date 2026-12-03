import { HERO_IMAGE_URL, PAKISTAN_CONTACT_NUMBER } from '../data/catalog';
import { ActiveOverlayView } from '../types/marketplace';
import { SafeEquipmentMedia } from './SafeEquipmentMedia';

interface HeroSectionProps {
  activeListingsCount: number;
  onExploreEquipment: () => void;
  onOpenOverlay: (view: ActiveOverlayView) => void;
}

export function HeroSection({
  activeListingsCount,
  onExploreEquipment,
  onOpenOverlay,
}: HeroSectionProps) {
  return (
    <section className="relative bg-obsidian text-on-obsidian overflow-hidden border-b border-dark-outline-variant">
      <div className="max-w-[1320px] mx-auto px-page-margin py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg z-10">
          <span className="font-mono text-mono-sm text-accent uppercase tracking-widest">
            Pakistan Enterprise &amp; Studio Hardware Exchange
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-obsidian text-balance">
            PREMIUM TECHNOLOGY. SMARTER MARKETPLACE.
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            Discover, buy and sell serial-verified enterprise IT equipment across Karachi, Lahore, and Islamabad — backed by Escrow &amp; Cash on Delivery.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={onExploreEquipment}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-label text-label-lg transition-colors duration-150 hover:bg-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap cursor-pointer"
            >
              <span>Explore Equipment</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
            <button
              type="button"
              onClick={() => onOpenOverlay('sell')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-dark-outline-variant bg-charcoal text-on-charcoal font-label text-label-lg transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap cursor-pointer"
            >
              <span>Sell Your Equipment</span>
            </button>
          </div>

          {/* Marketplace Metrics Strip */}
          <div className="grid grid-cols-3 gap-gutter-md pt-gutter-lg border-t border-dark-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-on-obsidian tabular-nums">
                {(4808 + activeListingsCount).toLocaleString()}+
              </span>
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Verified Listings
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-accent tabular-nums">99.4%</span>
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Escrow Fulfillment
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-on-obsidian tabular-nums">
                {PAKISTAN_CONTACT_NUMBER}
              </span>
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Pakistan Concierge
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-lg overflow-hidden border border-dark-outline-variant bg-charcoal">
            <div className="w-full aspect-[16/10] bg-obsidian overflow-hidden">
              <SafeEquipmentMedia
                listing={{
                  title: 'Enterprise Workstation & Server Cluster',
                  brand: 'TECHVAULT',
                  modelNumber: 'SERIAL-VERIFIED',
                  category: 'Servers & Workstations',
                  imageUrl: HERO_IMAGE_URL,
                }}
                alt="Matte-black precision workstation, flagship aluminum laptop, and enterprise rackmount server"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-gutter-lg py-gutter-md bg-charcoal border-t border-dark-outline-variant flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-accent text-title-md" aria-hidden="true">
                  verified
                </span>
                <span className="font-label text-label-md text-on-charcoal">
                  Serial-Verified Enterprise Hardware
                </span>
              </div>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant whitespace-nowrap">
                KARACHI · LAHORE · ISLAMABAD
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
