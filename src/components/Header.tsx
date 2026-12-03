import { FormEvent, useEffect, useRef, useState } from 'react';
import { HARDWARE_CATEGORIES, formatPKR } from '../data/catalog';
import { ActiveOverlayView, EquipmentListing, UserSession } from '../types/marketplace';

interface HeaderProps {
  listings: EquipmentListing[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  onSelectCategory: (categoryName: string) => void;
  onSelectListing: (listing: EquipmentListing) => void;
  onOpenOverlay: (view: ActiveOverlayView) => void;
  user: UserSession | null;
  watchlistCount: number;
  flaggedCount: number;
  onLogout: () => void;
}

export function Header({
  listings,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onSelectCategory,
  onSelectListing,
  onOpenOverlay,
  user,
  watchlistCount,
  flaggedCount,
  onLogout,
}: HeaderProps) {
  const [catOpen, setCatOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const catRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLFormElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;
      if (catRef.current && !catRef.current.contains(target)) {
        setCatOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchFocused(false);
      }
      if (accountRef.current && !accountRef.current.contains(target)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const activeListings = listings.filter((item) => item.status === 'active');
  const q = searchQuery.trim().toLowerCase();
  const suggestions = activeListings
    .filter(
      (item) =>
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.modelNumber.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    )
    .slice(0, 6);

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    setSearchFocused(false);
    onSearchSubmit(searchQuery);
  }

  return (
    <header className="sticky top-0 z-40 bg-obsidian text-on-obsidian border-b border-dark-outline-variant">
      <div className="max-w-[1320px] mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
        {/* Brand Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onOpenOverlay(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
            <rect x="1" y="1" width="30" height="30" rx="6" fill="#18181B" stroke="#C5A059" strokeWidth="1.5" />
            <path d="M9 11H23M16 11V22M11.5 22H20.5" stroke="#E5E1E4" strokeWidth="2" strokeLinecap="round" />
            <circle cx="23" cy="11" r="1.5" fill="#C5A059" />
          </svg>
          <div className="flex flex-col">
            <span className="font-display text-title-lg text-on-obsidian tracking-wider whitespace-nowrap">TECHVAULT</span>
          </div>
        </a>

        {/* Desktop Navigation & Categories Dropdown */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          <div className="relative" ref={catRef}>
            <button
              id="categories-menu-btn"
              type="button"
              aria-expanded={catOpen}
              aria-controls="categories-dropdown"
              onClick={() => setCatOpen((prev) => !prev)}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-obsidian hover:text-accent transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-gutter-xs py-gutter-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Categories</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {catOpen ? 'expand_less' : 'expand_more'}
              </span>
            </button>
            {catOpen && (
              <div
                id="categories-dropdown"
                className="absolute left-0 top-full mt-gutter-sm w-[560px] rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-xl p-gutter-lg z-50"
              >
                <div className="flex items-center justify-between pb-gutter-sm mb-gutter-md border-b border-light-outline-variant">
                  <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
                    Hardware Categories
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setCatOpen(false);
                      onOpenOverlay('browse');
                    }}
                    className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary cursor-pointer"
                  >
                    View All 12
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-gutter-xs">
                  {HARDWARE_CATEGORIES.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => {
                        setCatOpen(false);
                        onSelectCategory(category.name);
                      }}
                      className="text-left px-gutter-sm py-gutter-sm rounded-sm font-body text-body-sm text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenOverlay('browse')}
            className="font-label text-label-lg text-on-obsidian hover:text-accent transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Buy Equipment
          </button>
          <a
            href="#how-it-works"
            onClick={() => onOpenOverlay(null)}
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-on-obsidian transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            How It Works
          </a>
        </nav>

        {/* Search Bar with Product Suggestions */}
        <div className="hidden md:block flex-1 max-w-md relative">
          <form
            ref={searchRef}
            onSubmit={handleFormSubmit}
            role="search"
            className="relative w-full"
          >
            <div className="flex items-center w-full rounded bg-dark-surface-container border border-dark-outline-variant px-gutter-md py-2 focus-within:border-accent transition-colors duration-150">
              <span className="material-symbols-outlined text-dark-outline mr-gutter-sm text-title-lg" aria-hidden="true">
                search
              </span>
              <input
                id="nav-search-input"
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setSearchFocused(true);
                }}
                aria-label="Search equipment, brands, or model numbers"
                placeholder="Search Dell PowerEdge, RTX 4090, Cisco..."
                role="combobox"
                aria-expanded={searchFocused && suggestions.length > 0}
                aria-autocomplete="list"
                aria-controls="nav-search-suggestions"
                autoComplete="off"
                className="w-full bg-transparent border-none p-0 font-body text-body-md text-on-obsidian placeholder:text-dark-outline focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="ml-gutter-sm px-gutter-sm py-gutter-xs rounded-sm bg-accent text-on-accent font-label text-label-sm hover:bg-dark-secondary transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Search
              </button>
            </div>
            {searchFocused && suggestions.length > 0 && (
              <ul
                id="nav-search-suggestions"
                role="listbox"
                aria-label="Search suggestions"
                className="absolute left-0 right-0 top-full mt-gutter-xs rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-xl divide-y divide-light-outline-variant overflow-hidden z-50"
              >
                {suggestions.map((item) => (
                  <li
                    key={item.id}
                    role="option"
                    aria-selected={false}
                    onClick={() => {
                      onSearchChange(item.title);
                      setSearchFocused(false);
                      onSelectListing(item);
                    }}
                    className="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="font-body text-body-md text-light-on-surface truncate">{item.title}</span>
                      <span className="font-mono text-mono-sm text-light-outline">
                        {item.brand} · {formatPKR(item.price)}
                      </span>
                    </div>
                    <span className="font-mono text-mono-sm text-light-outline shrink-0">{item.category}</span>
                  </li>
                ))}
              </ul>
            )}
          </form>
        </div>

        {/* Global Header Actions */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => onOpenOverlay('sell')}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded bg-accent text-on-accent font-label text-label-md transition-colors duration-150 hover:bg-dark-secondary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add_circle
            </span>
            <span>Sell Your Equipment</span>
          </button>

          {!user ? (
            <button
              type="button"
              onClick={() => onOpenOverlay('auth')}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded border border-dark-outline-variant text-on-obsidian font-label text-label-md transition-colors duration-150 hover:border-accent hover:text-accent whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                person
              </span>
              <span>Login / Register</span>
            </button>
          ) : (
            <div className="relative" ref={accountRef}>
              <button
                type="button"
                onClick={() => setAccountOpen((prev) => !prev)}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded border border-dark-outline-variant text-on-obsidian font-label text-label-md transition-colors duration-150 hover:border-accent hover:text-accent whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md text-accent" aria-hidden="true">
                  verified_user
                </span>
                <span className="max-w-[120px] truncate">{user.name}</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  expand_more
                </span>
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-full mt-gutter-sm w-64 rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-xl p-gutter-sm z-50">
                  <div className="px-gutter-sm py-gutter-sm border-b border-light-outline-variant mb-gutter-xs">
                    <p className="font-headline text-title-md text-light-on-surface truncate">{user.name}</p>
                    <p className="font-mono text-mono-sm text-light-outline truncate">
                      {user.company} · {user.role.toUpperCase()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      onOpenOverlay('seller-dashboard');
                    }}
                    className="w-full text-left px-gutter-sm py-gutter-sm rounded-sm font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low flex items-center justify-between cursor-pointer"
                  >
                    <span>Seller Dashboard</span>
                    <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">
                      inventory_2
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      onOpenOverlay('watchlist');
                    }}
                    className="w-full text-left px-gutter-sm py-gutter-sm rounded-sm font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low flex items-center justify-between cursor-pointer"
                  >
                    <span>Saved Watchlist</span>
                    <span className="font-mono text-mono-sm text-light-secondary tabular-nums">{watchlistCount}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      onOpenOverlay('admin-moderation');
                    }}
                    className="w-full text-left px-gutter-sm py-gutter-sm rounded-sm font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low flex items-center justify-between cursor-pointer"
                  >
                    <span>Admin Moderation</span>
                    <span className="font-mono text-mono-sm text-warning tabular-nums">{flaggedCount}</span>
                  </button>
                  <div className="border-t border-light-outline-variant mt-gutter-xs pt-gutter-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setAccountOpen(false);
                        onLogout();
                      }}
                      className="w-full text-left px-gutter-sm py-gutter-sm rounded-sm font-body text-body-md text-light-error hover:bg-light-error-container/40 cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
