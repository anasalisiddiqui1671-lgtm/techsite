import { formatPKR } from '../data/catalog';
import { EquipmentListing } from '../types/marketplace';
import { SafeEquipmentMedia } from './SafeEquipmentMedia';

interface EquipmentCardProps {
  listing: EquipmentListing;
  variant?: 'featured' | 'recent';
  actionLabel?: string;
  isSaved: boolean;
  onToggleSave: (listingId: string) => void;
  onInspect: (listing: EquipmentListing) => void;
}

export function EquipmentCard({
  listing,
  variant = 'recent',
  actionLabel,
  isSaved,
  onToggleSave,
  onInspect,
}: EquipmentCardProps) {
  const isNew = listing.condition === 'New';
  const footerCta = actionLabel || (variant === 'featured' ? 'View Listing' : 'Inspect Specs');

  return (
    <article
      onClick={() => onInspect(listing)}
      className="group h-full flex flex-col justify-between rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden transition-transform duration-200 hover:-translate-y-1 hover:border-accent cursor-pointer"
    >
      <div className="relative aspect-[4/3] bg-light-surface-container-low overflow-hidden">
        <SafeEquipmentMedia listing={listing} className="w-full h-full object-cover" />
        {listing.featured && variant === 'featured' && (
          <span
            role="status"
            className="absolute top-3 left-3 px-gutter-sm py-gutter-xs rounded-sm bg-charcoal text-accent font-label text-label-sm uppercase tracking-wider"
          >
            Featured
          </span>
        )}
        <span
          className={`absolute top-3 right-3 px-gutter-sm py-gutter-xs rounded-sm font-label text-label-sm ${
            isNew
              ? 'bg-success text-on-success'
              : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
          }`}
        >
          {listing.condition}
        </span>
        <button
          type="button"
          aria-label={isSaved ? `Remove ${listing.title} from watchlist` : `Save ${listing.title} to watchlist`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(listing.id);
          }}
          className={`absolute bottom-3 right-3 w-9 h-9 rounded-sm flex items-center justify-center border transition-colors cursor-pointer ${
            isSaved
              ? 'bg-obsidian text-accent border-accent'
              : 'bg-light-surface-container-lowest/90 text-light-on-surface border-light-outline-variant hover:border-accent hover:text-light-secondary'
          }`}
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {isSaved ? 'bookmark_added' : 'bookmark_add'}
          </span>
        </button>
      </div>

      <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
        <header className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-outline uppercase">
            {listing.brand} · {listing.modelNumber}
          </span>
          <h3 className="font-headline text-title-lg text-light-on-surface text-balance">
            {listing.title}
          </h3>
        </header>
        <p className="text-body-sm text-light-on-surface-variant">
          {listing.location} · {listing.sellerName}
        </p>
        <span className="font-mono text-mono-sm text-light-outline tabular-nums">
          {listing.postedDate}
        </span>
      </div>

      <footer className="px-gutter-lg py-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-md bg-light-surface-container-lowest">
        <span className="font-headline text-title-lg text-light-on-surface tabular-nums">
          {formatPKR(listing.price)}
        </span>
        <span className="font-label text-label-md text-light-secondary group-hover:underline">
          {footerCta}
        </span>
      </footer>
    </article>
  );
}
