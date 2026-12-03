import { HARDWARE_CATEGORIES } from '../data/catalog';
import { EquipmentListing } from '../types/marketplace';

interface CategoriesSectionProps {
  listings: EquipmentListing[];
  onSelectCategory: (categoryName: string) => void;
}

export function CategoriesSection({ listings, onSelectCategory }: CategoriesSectionProps) {
  const activeListings = listings.filter((item) => item.status === 'active');

  return (
    <section
      id="categories"
      className="py-section-sm lg:py-section-lg bg-light-surface-container-low border-y border-light-outline-variant"
    >
      <div className="max-w-[1320px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-secondary uppercase tracking-wider">
            12 Specialized Hardware Verticals
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
            Popular Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
          {HARDWARE_CATEGORIES.map((category) => {
            const addedCount = activeListings.filter((item) => item.category === category.name).length;
            const displayCount = category.baseCount + Math.max(0, addedCount - 1);

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.name)}
                className="group h-full text-left flex items-center justify-between gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-200 hover:border-accent cursor-pointer"
              >
                <div className="flex items-center gap-gutter-md min-w-0">
                  <span
                    className="material-symbols-outlined text-headline-md text-light-secondary shrink-0"
                    aria-hidden="true"
                  >
                    {category.icon}
                  </span>
                  <div className="flex flex-col min-w-0">
                    <h3 className="font-headline text-title-md text-light-on-surface truncate">
                      {category.name}
                    </h3>
                    <span className="font-mono text-mono-sm text-light-outline tabular-nums">
                      {displayCount} Listings
                    </span>
                  </div>
                </div>
                <span
                  className="material-symbols-outlined text-light-outline group-hover:text-light-secondary transition-colors shrink-0"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
