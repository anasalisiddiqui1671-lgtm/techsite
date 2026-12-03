import { HARDWARE_CATEGORIES } from '../data/catalog';
import { EquipmentCondition, EquipmentListing } from '../types/marketplace';
import { EquipmentCard } from './EquipmentCard';

interface MarketplaceBrowseModalProps {
  listings: EquipmentListing[];
  selectedCategory: string;
  selectedCondition: 'all' | EquipmentCondition;
  selectedSellerName: string | null;
  searchQuery: string;
  sortBy: 'newest' | 'price-asc' | 'price-desc';
  watchlistIds: string[];
  onCategoryChange: (cat: string) => void;
  onConditionChange: (cond: 'all' | EquipmentCondition) => void;
  onClearSeller: () => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: 'newest' | 'price-asc' | 'price-desc') => void;
  onToggleSave: (listingId: string) => void;
  onInspect: (listing: EquipmentListing) => void;
  onClose: () => void;
}

export function MarketplaceBrowseModal({
  listings,
  selectedCategory,
  selectedCondition,
  selectedSellerName,
  searchQuery,
  sortBy,
  watchlistIds,
  onCategoryChange,
  onConditionChange,
  onClearSeller,
  onSearchChange,
  onSortChange,
  onToggleSave,
  onInspect,
  onClose,
}: MarketplaceBrowseModalProps) {
  const q = searchQuery.trim().toLowerCase();

  const filtered = listings
    .filter((item) => item.status === 'active')
    .filter((item) => selectedCategory === 'all' || item.category === selectedCategory)
    .filter((item) => selectedCondition === 'all' || item.condition === selectedCondition)
    .filter((item) => !selectedSellerName || item.sellerName === selectedSellerName)
    .filter(
      (item) =>
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.modelNumber.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.sellerName.toLowerCase().includes(q)
    )
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });

  return (
    <div
      className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-xs flex items-start justify-center p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="browse-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1280px] rounded-lg bg-light-surface text-light-on-surface border border-light-outline-variant shadow-2xl overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-obsidian text-on-obsidian px-gutter-lg py-gutter-md border-b border-dark-outline-variant flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col">
            <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
              TECHVAULT Live Exchange Catalog
            </span>
            <h2 id="browse-modal-title" className="font-display text-headline-md text-on-obsidian">
              Browse Verified Equipment ({filtered.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close catalog browser"
            className="w-9 h-9 rounded-sm border border-dark-outline-variant text-on-obsidian hover:border-accent flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="p-gutter-lg bg-light-surface-container-low border-b border-light-outline-variant flex flex-col gap-gutter-md">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center">
            <div className="md:col-span-5">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter by model, brand, SKU, or seller..."
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
              />
            </div>
            <div className="md:col-span-4">
              <select
                aria-label="Filter by category"
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
              >
                <option value="all">All 12 Hardware Categories</option>
                {HARDWARE_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3">
              <select
                aria-label="Sort listings"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as 'newest' | 'price-asc' | 'price-desc')}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
              >
                <option value="newest">Sort: Featured &amp; Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {(['all', 'New', 'Refurbished', 'Used'] as const).map((cond) => (
                <button
                  key={cond}
                  type="button"
                  onClick={() => onConditionChange(cond)}
                  className={`px-gutter-md py-1.5 rounded-sm font-label text-label-md transition-colors cursor-pointer ${
                    selectedCondition === cond
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-accent'
                  }`}
                >
                  {cond === 'all' ? 'All Conditions' : cond}
                </button>
              ))}

              {selectedSellerName && (
                <button
                  type="button"
                  onClick={onClearSeller}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-sm bg-obsidian text-accent font-mono text-mono-sm cursor-pointer"
                >
                  <span>Seller: {selectedSellerName}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              )}
            </div>

            {(selectedCategory !== 'all' ||
              selectedCondition !== 'all' ||
              selectedSellerName ||
              searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('all');
                  onConditionChange('all');
                  onClearSeller();
                  onSearchChange('');
                }}
                className="font-label text-label-sm text-light-secondary hover:underline cursor-pointer"
              >
                Reset All Filters
              </button>
            )}
          </div>
        </div>

        {/* Grid Results */}
        <div className="p-gutter-lg max-h-[65vh] overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="py-section-sm text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[40px] text-light-outline" aria-hidden="true">
                inventory_2
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                No verified listings match these filters
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Clear a category or condition filter to inspect all available enterprise equipment.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {filtered.map((item) => (
                <EquipmentCard
                  key={item.id}
                  listing={item}
                  isSaved={watchlistIds.includes(item.id)}
                  onToggleSave={onToggleSave}
                  onInspect={onInspect}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
