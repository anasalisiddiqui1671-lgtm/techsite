import { TOP_RATED_SELLERS } from '../data/catalog';
import { SellerProfile } from '../types/marketplace';

interface SellersSectionProps {
  onSelectSeller: (seller: SellerProfile) => void;
}

export function SellersSection({ onSelectSeller }: SellersSectionProps) {
  return (
    <section className="py-section-sm lg:py-section-lg bg-charcoal text-on-charcoal border-y border-dark-outline-variant">
      <div className="max-w-[1320px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
            Audited Enterprise &amp; Studio Partners
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-charcoal">
            Top-Rated Sellers
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {TOP_RATED_SELLERS.map((seller) => (
            <button
              key={seller.id}
              type="button"
              onClick={() => onSelectSeller(seller)}
              className="h-full text-left flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-obsidian border border-dark-outline-variant hover:border-accent transition-colors cursor-pointer"
            >
              <div className="flex flex-col gap-gutter-xs w-full">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-headline text-title-md text-on-obsidian">{seller.name}</h3>
                  <span className="font-mono text-mono-sm text-accent tabular-nums shrink-0">
                    {seller.rating.toFixed(2)} ★
                  </span>
                </div>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  {seller.location} · {seller.specialty}
                </p>
              </div>
              <div className="flex items-center justify-between gap-gutter-sm w-full">
                <span className="font-mono text-mono-sm text-dark-outline tabular-nums">
                  {seller.verifiedSales} Verified Sales
                </span>
                <span className="font-mono text-mono-sm text-accent">View Stock</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
