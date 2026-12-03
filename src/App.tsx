import { useEffect, useState } from 'react';
import {
  AdminModerationModal,
  AuthModal,
  SellerDashboardModal,
  WatchlistModal,
} from './components/AccountAndAdminModals';
import { CategoriesSection } from './components/CategoriesSection';
import { EquipmentCard } from './components/EquipmentCard';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InspectionModal } from './components/InspectionModal';
import { MarketplaceBrowseModal } from './components/MarketplaceBrowseModal';
import { SellFlowModal } from './components/SellFlowModal';
import { SellersSection } from './components/SellersSection';
import {
  Footer,
  HowItWorksAndTrustSection,
  SellCtaBand,
} from './components/TrustAndCtaSections';
import { INITIAL_LISTINGS } from './data/catalog';
import {
  ActiveOverlayView,
  EquipmentCondition,
  EquipmentListing,
  EscrowOrder,
  InquiryMessage,
  SellerProfile,
  UserSession,
} from './types/marketplace';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [listings, setListings] = useState<EquipmentListing[]>(() =>
    loadStored('techvault_pk_listings_v2', INITIAL_LISTINGS)
  );
  const [watchlistIds, setWatchlistIds] = useState<string[]>(() =>
    loadStored('techvault_pk_watchlist_v2', ['tv-mbp-m3max', 'tv-pro-display-xdr'])
  );
  const [user, setUser] = useState<UserSession | null>(() =>
    loadStored('techvault_pk_user_v2', null)
  );
  const [inquiries, setInquiries] = useState<InquiryMessage[]>(() =>
    loadStored('techvault_pk_inquiries_v2', [])
  );
  const [orders, setOrders] = useState<EscrowOrder[]>(() =>
    loadStored('techvault_pk_orders_v2', [])
  );

  const [recentFilter, setRecentFilter] = useState<'all' | EquipmentCondition>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [browseCategory, setBrowseCategory] = useState<string>('all');
  const [browseCondition, setBrowseCondition] = useState<'all' | EquipmentCondition>('all');
  const [browseSellerName, setBrowseSellerName] = useState<string | null>(null);
  const [browseSort, setBrowseSort] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');

  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlayView>(null);
  const [inspectedListing, setInspectedListing] = useState<EquipmentListing | null>(null);
  const [editingListing, setEditingListing] = useState<EquipmentListing | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('techvault_pk_listings_v2', JSON.stringify(listings));
    } catch {
      // Ignore storage quota errors
    }
  }, [listings]);

  useEffect(() => {
    try {
      window.localStorage.setItem('techvault_pk_watchlist_v2', JSON.stringify(watchlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [watchlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem('techvault_pk_user_v2', JSON.stringify(user));
    } catch {
      // Ignore storage quota errors
    }
  }, [user]);

  useEffect(() => {
    try {
      window.localStorage.setItem('techvault_pk_inquiries_v2', JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      window.localStorage.setItem('techvault_pk_orders_v2', JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (inspectedListing) {
          setInspectedListing(null);
        } else if (activeOverlay) {
          setActiveOverlay(null);
          setEditingListing(null);
        }
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectedListing, activeOverlay]);

  const activeListings = listings.filter((item) => item.status === 'active');
  const featuredListings = activeListings.filter((item) => item.featured).slice(0, 3);

  const recentPool = activeListings.filter((item) => item.recent || item.id.startsWith('tv-custom-'));
  const filteredRecentListings = recentPool
    .filter((item) => recentFilter === 'all' || item.condition === recentFilter)
    .slice(0, 6);

  const flaggedCount = listings.filter((item) => item.status === 'flagged').length;

  function showToast(msg: string) {
    setToastMessage(msg);
  }

  function handleToggleSave(listingId: string) {
    setWatchlistIds((prev) => {
      const exists = prev.includes(listingId);
      const next = exists ? prev.filter((id) => id !== listingId) : [...prev, listingId];
      showToast(exists ? 'Removed from Saved Watchlist' : 'Saved to Watchlist');
      return next;
    });
  }

  function handleSelectCategory(categoryName: string) {
    setBrowseCategory(categoryName);
    setBrowseCondition('all');
    setBrowseSellerName(null);
    setActiveOverlay('browse');
  }

  function handleSelectSeller(seller: SellerProfile) {
    setBrowseSellerName(seller.name);
    setBrowseCategory('all');
    setBrowseCondition('all');
    setActiveOverlay('browse');
  }

  function handleSearchSubmit(query: string) {
    setSearchQuery(query);
    setBrowseCategory('all');
    setBrowseSellerName(null);
    setActiveOverlay('browse');
  }

  function handleOpenSell(editing?: EquipmentListing) {
    setEditingListing(editing || null);
    setActiveOverlay('sell');
  }

  function handleSaveListing(newOrUpdated: EquipmentListing) {
    setListings((prev) => {
      const exists = prev.some((item) => item.id === newOrUpdated.id);
      if (exists) {
        return prev.map((item) => (item.id === newOrUpdated.id ? newOrUpdated : item));
      }
      return [newOrUpdated, ...prev];
    });
    setEditingListing(null);
    showToast(
      newOrUpdated.status === 'draft'
        ? `Draft saved: ${newOrUpdated.title}`
        : `Published to marketplace: ${newOrUpdated.title}`
    );
  }

  function handlePublishDraft(listingId: string) {
    setListings((prev) =>
      prev.map((item) =>
        item.id === listingId ? { ...item, status: 'active', recent: true } : item
      )
    );
    showToast('Draft published to live marketplace');
  }

  function handleRemoveListing(listingId: string) {
    setListings((prev) =>
      prev.map((item) => (item.id === listingId ? { ...item, status: 'removed' } : item))
    );
    showToast('Listing archived from marketplace');
  }

  function handleApproveListing(listingId: string) {
    setListings((prev) =>
      prev.map((item) =>
        item.id === listingId ? { ...item, status: 'active', flagReason: undefined } : item
      )
    );
    showToast('Listing approved and restored to active exchange');
  }

  function handleFlagListing(listingId: string, reason: string) {
    setListings((prev) =>
      prev.map((item) =>
        item.id === listingId ? { ...item, status: 'flagged', flagReason: reason } : item
      )
    );
    showToast('Listing flagged for Admin Moderation review');
  }

  function handleSendInquiry(inquiry: Omit<InquiryMessage, 'id' | 'createdAt'>) {
    const newInquiry: InquiryMessage = {
      ...inquiry,
      id: `INQ-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setInquiries((prev) => [newInquiry, ...prev]);
    showToast(`Inquiry sent to ${inquiry.sellerName}`);
  }

  function handleCreateEscrowOrder(
    orderInput: Omit<EscrowOrder, 'id' | 'createdAt' | 'status'>
  ): EscrowOrder {
    const order: EscrowOrder = {
      ...orderInput,
      id: `TV-${Math.floor(10000 + Math.random() * 89999)}`,
      createdAt: new Date().toISOString(),
      status: 'Escrow Funded — Awaiting Dispatch',
    };
    setOrders((prev) => [order, ...prev]);
    showToast(`Escrow order #${order.id} authorized`);
    return order;
  }

  function handleJumpToSection(sectionId: string) {
    setActiveOverlay(null);
    setInspectedListing(null);
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }

  return (
    <div id="top" className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        listings={listings}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onSelectCategory={handleSelectCategory}
        onSelectListing={(listing) => setInspectedListing(listing)}
        onOpenOverlay={(view) => {
          if (view === 'sell') {
            handleOpenSell();
          } else {
            setActiveOverlay(view);
          }
        }}
        user={user}
        watchlistCount={watchlistIds.length}
        flaggedCount={flaggedCount}
        onLogout={() => {
          setUser(null);
          showToast('Signed out of TECHVAULT');
        }}
      />

      <main className="flex-1">
        <HeroSection
          activeListingsCount={activeListings.length}
          onExploreEquipment={() => {
            setBrowseCategory('all');
            setBrowseCondition('all');
            setBrowseSellerName(null);
            setActiveOverlay('browse');
          }}
          onOpenOverlay={(view) => {
            if (view === 'sell') {
              handleOpenSell();
            } else {
              setActiveOverlay(view);
            }
          }}
        />

        {/* Featured IT Equipment */}
        <section id="featured" className="py-section-sm lg:py-section-lg bg-light-surface">
          <div className="max-w-[1320px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-secondary uppercase tracking-wider">
                  Curated Selection · Sample Listings
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                  Featured IT Equipment
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setBrowseCategory('all');
                  setBrowseCondition('all');
                  setBrowseSellerName(null);
                  setActiveOverlay('browse');
                }}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-secondary transition-colors cursor-pointer self-start sm:self-auto"
              >
                <span>Browse All Marketplace</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {featuredListings.map((item) => (
                <EquipmentCard
                  key={item.id}
                  listing={item}
                  variant="featured"
                  actionLabel="View Listing"
                  isSaved={watchlistIds.includes(item.id)}
                  onToggleSave={handleToggleSave}
                  onInspect={(l) => setInspectedListing(l)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Popular Categories (All 12 Categories) */}
        <CategoriesSection listings={listings} onSelectCategory={handleSelectCategory} />

        {/* Recently Listed Products */}
        <section id="recent" className="py-section-sm lg:py-section-lg bg-light-surface">
          <div className="max-w-[1320px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-secondary uppercase tracking-wider">
                  Just Arrived · Demo Inventory
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                  Recently Listed Equipment
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                {(['all', 'New', 'Refurbished', 'Used'] as const).map((cond) => (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => setRecentFilter(cond)}
                    className={`px-gutter-md py-gutter-xs rounded-sm font-label text-label-md transition-colors cursor-pointer ${
                      recentFilter === cond
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border border-light-outline-variant text-light-on-surface hover:border-accent'
                    }`}
                  >
                    {cond === 'all' ? 'All' : cond}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {filteredRecentListings.map((item) => (
                <EquipmentCard
                  key={item.id}
                  listing={item}
                  variant="recent"
                  actionLabel="Inspect Specs"
                  isSaved={watchlistIds.includes(item.id)}
                  onToggleSave={handleToggleSave}
                  onInspect={(l) => setInspectedListing(l)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Top-Rated Sellers */}
        <SellersSection onSelectSeller={handleSelectSeller} />

        {/* How It Works & Trust and Safety */}
        <HowItWorksAndTrustSection />

        {/* Sell Equipment CTA Band */}
        <SellCtaBand onOpenSell={() => handleOpenSell()} />
      </main>

      <Footer
        onOpenOverlay={(view) => {
          if (view === 'sell') {
            handleOpenSell();
          } else {
            setActiveOverlay(view);
          }
        }}
        onJumpToSection={handleJumpToSection}
      />

      {/* Interactive Overlays */}
      {inspectedListing && (
        <InspectionModal
          listing={inspectedListing}
          isSaved={watchlistIds.includes(inspectedListing.id)}
          user={user}
          onClose={() => setInspectedListing(null)}
          onToggleSave={handleToggleSave}
          onSendInquiry={handleSendInquiry}
          onCreateEscrowOrder={handleCreateEscrowOrder}
          onFlagListing={handleFlagListing}
        />
      )}

      {activeOverlay === 'browse' && (
        <MarketplaceBrowseModal
          listings={listings}
          selectedCategory={browseCategory}
          selectedCondition={browseCondition}
          selectedSellerName={browseSellerName}
          searchQuery={searchQuery}
          sortBy={browseSort}
          watchlistIds={watchlistIds}
          onCategoryChange={setBrowseCategory}
          onConditionChange={setBrowseCondition}
          onClearSeller={() => setBrowseSellerName(null)}
          onSearchChange={setSearchQuery}
          onSortChange={setBrowseSort}
          onToggleSave={handleToggleSave}
          onInspect={(l) => setInspectedListing(l)}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'sell' && (
        <SellFlowModal
          user={user}
          editingListing={editingListing}
          onClose={() => {
            setActiveOverlay(null);
            setEditingListing(null);
          }}
          onSaveListing={handleSaveListing}
        />
      )}

      {activeOverlay === 'auth' && (
        <AuthModal
          onClose={() => setActiveOverlay(null)}
          onLogin={(session) => {
            setUser(session);
            showToast(`Signed in as ${session.name}`);
          }}
        />
      )}

      {activeOverlay === 'watchlist' && (
        <WatchlistModal
          listings={listings}
          watchlistIds={watchlistIds}
          onToggleSave={handleToggleSave}
          onInspect={(l) => setInspectedListing(l)}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'seller-dashboard' && (
        <SellerDashboardModal
          user={user}
          listings={listings}
          inquiries={inquiries}
          orders={orders}
          onOpenSell={handleOpenSell}
          onPublishDraft={handlePublishDraft}
          onRemoveListing={handleRemoveListing}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {activeOverlay === 'admin-moderation' && (
        <AdminModerationModal
          listings={listings}
          onApproveListing={handleApproveListing}
          onRemoveListing={handleRemoveListing}
          onClose={() => setActiveOverlay(null)}
        />
      )}

      {/* Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 px-gutter-lg py-gutter-sm rounded bg-obsidian text-on-obsidian border border-accent shadow-xl flex items-center gap-gutter-sm"
        >
          <span className="material-symbols-outlined text-accent text-title-md" aria-hidden="true">
            verified
          </span>
          <span className="font-label text-label-md">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
