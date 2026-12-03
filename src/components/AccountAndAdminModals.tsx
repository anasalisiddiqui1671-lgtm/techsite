import { FormEvent, useState } from 'react';
import { formatPKR } from '../data/catalog';
import {
  EquipmentListing,
  EscrowOrder,
  InquiryMessage,
  UserSession,
} from '../types/marketplace';
import { EquipmentCard } from './EquipmentCard';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (session: UserSession) => void;
}

export function AuthModal({ onClose, onLogin }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('Bilal Siddiqui');
  const [email, setEmail] = useState('bilal@induscompute.pk');
  const [company, setCompany] = useState('Indus Compute (Pvt) Ltd');
  const [location, setLocation] = useState('Karachi, PK');
  const [role, setRole] = useState<'buyer' | 'seller' | 'admin'>('seller');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onLogin({
      id: `user-${Date.now()}`,
      name: name.trim() || 'TECHVAULT Member',
      email: email.trim() || 'member@techvault.pk',
      company: company.trim() || 'Enterprise Partner PK',
      role,
      location: location.trim() || 'Karachi, PK',
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-xs flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-obsidian text-on-obsidian px-gutter-lg py-gutter-md border-b border-dark-outline-variant flex items-center justify-between">
          <div>
            <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
              KYB &amp; Member Access · Pakistan
            </span>
            <h2 id="auth-modal-title" className="font-display text-headline-md text-on-obsidian">
              {mode === 'login' ? 'Sign In to TECHVAULT' : 'Register Partner Account'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close authentication modal"
            className="w-9 h-9 rounded-sm border border-dark-outline-variant text-on-obsidian hover:border-accent flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="grid grid-cols-2 gap-gutter-xs p-1 rounded bg-light-surface-container-low border border-light-outline-variant">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2 rounded-sm font-label text-label-md cursor-pointer ${
                mode === 'login' ? 'bg-obsidian text-on-obsidian' : 'text-light-on-surface-variant'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`py-2 rounded-sm font-label text-label-md cursor-pointer ${
                mode === 'register' ? 'bg-obsidian text-on-obsidian' : 'text-light-on-surface-variant'
              }`}
            >
              Register
            </button>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">Full Name</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">Corporate Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
            />
          </label>

          {mode === 'register' && (
            <div className="grid grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Company / Studio</span>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">City (PK)</span>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                />
              </label>
            </div>
          )}

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">Workspace Role</span>
            <div className="grid grid-cols-3 gap-gutter-xs">
              {(['buyer', 'seller', 'admin'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`py-2 rounded-sm border font-label text-label-sm uppercase cursor-pointer ${
                    role === r
                      ? 'bg-obsidian text-on-obsidian border-obsidian'
                      : 'border-light-outline-variant text-light-on-surface hover:border-accent'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded bg-accent text-on-accent font-label text-label-lg hover:bg-dark-secondary transition-colors cursor-pointer"
          >
            {mode === 'login' ? 'Access Workspace' : 'Complete KYB Registration'}
          </button>
        </form>
      </div>
    </div>
  );
}

interface WatchlistModalProps {
  listings: EquipmentListing[];
  watchlistIds: string[];
  onToggleSave: (listingId: string) => void;
  onInspect: (listing: EquipmentListing) => void;
  onClose: () => void;
}

export function WatchlistModal({
  listings,
  watchlistIds,
  onToggleSave,
  onInspect,
  onClose,
}: WatchlistModalProps) {
  const savedItems = listings.filter((item) => watchlistIds.includes(item.id) && item.status === 'active');

  return (
    <div
      className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-xs flex items-start justify-center p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="watchlist-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl rounded-lg bg-light-surface text-light-on-surface border border-light-outline-variant shadow-2xl overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-obsidian text-on-obsidian px-gutter-lg py-gutter-md border-b border-dark-outline-variant flex items-center justify-between">
          <div>
            <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
              Procurement Shortlist
            </span>
            <h2 id="watchlist-modal-title" className="font-display text-headline-md text-on-obsidian">
              Saved Watchlist ({savedItems.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close watchlist"
            className="w-9 h-9 rounded-sm border border-dark-outline-variant text-on-obsidian hover:border-accent flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg max-h-[75vh] overflow-y-auto">
          {savedItems.length === 0 ? (
            <div className="py-section-sm text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[40px] text-light-outline" aria-hidden="true">
                bookmark_border
              </span>
              <h3 className="font-headline text-title-lg">Your watchlist is empty</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Click the bookmark icon on any hardware listing to track pricing and serial availability.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {savedItems.map((item) => (
                <EquipmentCard
                  key={item.id}
                  listing={item}
                  isSaved={true}
                  onToggleSave={onToggleSave}
                  onInspect={(l) => {
                    onClose();
                    onInspect(l);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface SellerDashboardModalProps {
  user: UserSession | null;
  listings: EquipmentListing[];
  inquiries: InquiryMessage[];
  orders: EscrowOrder[];
  onOpenSell: (editing?: EquipmentListing) => void;
  onPublishDraft: (listingId: string) => void;
  onRemoveListing: (listingId: string) => void;
  onClose: () => void;
}

export function SellerDashboardModal({
  user,
  listings,
  inquiries,
  orders,
  onOpenSell,
  onPublishDraft,
  onRemoveListing,
  onClose,
}: SellerDashboardModalProps) {
  const sellerListings = listings.filter((item) => item.status !== 'removed');
  const drafts = sellerListings.filter((item) => item.status === 'draft');
  const active = sellerListings.filter((item) => item.status === 'active');

  return (
    <div
      className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-xs flex items-start justify-center p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="seller-dashboard-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl rounded-lg bg-light-surface text-light-on-surface border border-light-outline-variant shadow-2xl overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-obsidian text-on-obsidian px-gutter-lg py-gutter-md border-b border-dark-outline-variant flex items-center justify-between gap-gutter-md">
          <div>
            <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
              {user?.company || 'Pakistan Partner Console'}
            </span>
            <h2 id="seller-dashboard-title" className="font-display text-headline-md text-on-obsidian">
              Seller Dashboard
            </h2>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSell();
              }}
              className="px-gutter-md py-2 rounded bg-accent text-on-accent font-label text-label-md hover:bg-dark-secondary cursor-pointer"
            >
              Post Equipment Ad
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close seller dashboard"
              className="w-9 h-9 rounded-sm border border-dark-outline-variant text-on-obsidian hover:border-accent flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-xl max-h-[75vh] overflow-y-auto">
          {/* Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
            <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
              <span className="font-mono text-mono-sm text-light-outline">ACTIVE ADS</span>
              <p className="font-headline text-headline-md tabular-nums mt-1">{active.length}</p>
            </div>
            <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
              <span className="font-mono text-mono-sm text-light-outline">SAVED DRAFTS</span>
              <p className="font-headline text-headline-md tabular-nums mt-1">{drafts.length}</p>
            </div>
            <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
              <span className="font-mono text-mono-sm text-light-outline">INQUIRIES</span>
              <p className="font-headline text-headline-md tabular-nums mt-1">{inquiries.length}</p>
            </div>
            <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
              <span className="font-mono text-mono-sm text-light-outline">ESCROW / COD ORDERS</span>
              <p className="font-headline text-headline-md tabular-nums mt-1">{orders.length}</p>
            </div>
          </div>

          {/* Saved Drafts */}
          {drafts.length > 0 && (
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-title-lg">Saved Drafts</h3>
              <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest divide-y divide-light-outline-variant">
                {drafts.map((item) => (
                  <div
                    key={item.id}
                    className="px-gutter-md py-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm"
                  >
                    <div>
                      <p className="font-headline text-title-md">{item.title}</p>
                      <span className="font-mono text-mono-sm text-light-outline">
                        {item.brand} · {item.category} · {formatPKR(item.price)}
                      </span>
                    </div>
                    <div className="flex items-center gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenSell(item);
                        }}
                        className="px-gutter-sm py-1.5 rounded-sm border border-light-outline-variant font-label text-label-sm hover:border-accent cursor-pointer"
                      >
                        Edit Draft
                      </button>
                      <button
                        type="button"
                        onClick={() => onPublishDraft(item.id)}
                        className="px-gutter-sm py-1.5 rounded-sm bg-accent text-on-accent font-label text-label-sm cursor-pointer"
                      >
                        Publish Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Active Inventory Management */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-lg">Managed Inventory</h3>
            <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest divide-y divide-light-outline-variant">
              {active.slice(0, 8).map((item) => (
                <div
                  key={item.id}
                  className="px-gutter-md py-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm"
                >
                  <div className="min-w-0">
                    <p className="font-headline text-title-md truncate">{item.title}</p>
                    <span className="font-mono text-mono-sm text-light-outline">
                      SN: {item.serialNumber} · {item.condition} · {formatPKR(item.price)}
                    </span>
                  </div>
                  <div className="flex items-center gap-gutter-sm shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenSell(item);
                      }}
                      className="px-gutter-sm py-1.5 rounded-sm border border-light-outline-variant font-label text-label-sm hover:border-accent cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveListing(item.id)}
                      className="px-gutter-sm py-1.5 rounded-sm border border-light-outline-variant text-light-error font-label text-label-sm hover:border-light-error cursor-pointer"
                    >
                      Archive
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Buyer Inquiries & Escrow Orders */}
          {(inquiries.length > 0 || orders.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-title-lg">Recent Buyer Inquiries</h3>
                <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest divide-y divide-light-outline-variant">
                  {inquiries.length === 0 ? (
                    <p className="p-gutter-md font-body text-body-sm text-light-outline">No inquiries yet.</p>
                  ) : (
                    inquiries.map((inq) => (
                      <div key={inq.id} className="p-gutter-md flex flex-col gap-gutter-xs">
                        <div className="flex justify-between font-label text-label-sm">
                          <span>{inq.buyerName}</span>
                          <span className="font-mono text-light-secondary">{inq.channel}</span>
                        </div>
                        <span className="font-mono text-mono-sm text-light-outline">{inq.listingTitle}</span>
                        <p className="font-body text-body-sm text-light-on-surface-variant">{inq.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-title-lg">Escrow &amp; COD Orders</h3>
                <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest divide-y divide-light-outline-variant">
                  {orders.length === 0 ? (
                    <p className="p-gutter-md font-body text-body-sm text-light-outline">No active orders.</p>
                  ) : (
                    orders.map((ord) => (
                      <div key={ord.id} className="p-gutter-md flex flex-col gap-gutter-xs">
                        <div className="flex justify-between font-label text-label-sm">
                          <span>Order #{ord.id}</span>
                          <span className="font-mono text-success tabular-nums">{formatPKR(ord.total)}</span>
                        </div>
                        <span className="font-body text-body-sm">{ord.listingTitle}</span>
                        <span className="font-mono text-mono-sm text-light-outline">{ord.paymentMethod}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface AdminModerationModalProps {
  listings: EquipmentListing[];
  onApproveListing: (listingId: string) => void;
  onRemoveListing: (listingId: string) => void;
  onClose: () => void;
}

export function AdminModerationModal({
  listings,
  onApproveListing,
  onRemoveListing,
  onClose,
}: AdminModerationModalProps) {
  const flaggedListings = listings.filter((item) => item.status === 'flagged');
  const activeCount = listings.filter((item) => item.status === 'active').length;

  return (
    <div
      className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-xs flex items-start justify-center p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-moderation-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-lg bg-light-surface text-light-on-surface border border-light-outline-variant shadow-2xl overflow-hidden my-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-obsidian text-on-obsidian px-gutter-lg py-gutter-md border-b border-dark-outline-variant flex items-center justify-between">
          <div>
            <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
              Trust &amp; Safety Governance
            </span>
            <h2 id="admin-moderation-title" className="font-display text-headline-md text-on-obsidian">
              Admin Moderation Queue ({flaggedListings.length} Flagged · {activeCount} Active)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close moderation queue"
            className="w-9 h-9 rounded-sm border border-dark-outline-variant text-on-obsidian hover:border-accent flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md max-h-[75vh] overflow-y-auto">
          {flaggedListings.length === 0 ? (
            <div className="py-section-sm text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[40px] text-success" aria-hidden="true">
                verified_user
              </span>
              <h3 className="font-headline text-title-lg">Moderation queue clear</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                All active listings have passed KYB identity checks and hardware serial screening.
              </p>
            </div>
          ) : (
            flaggedListings.map((item) => (
              <div
                key={item.id}
                className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-warning uppercase">Flagged Review</span>
                    <span className="font-mono text-mono-sm text-light-outline">
                      SN: {item.serialNumber}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg">{item.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Seller: {item.sellerName} ({item.location}) · {formatPKR(item.price)}
                  </p>
                  <p className="font-body text-body-sm text-light-error">
                    Reason: {item.flagReason || 'Pending manual serial audit'}
                  </p>
                </div>

                <div className="flex items-center gap-gutter-sm shrink-0">
                  <button
                    type="button"
                    onClick={() => onApproveListing(item.id)}
                    className="px-gutter-md py-2 rounded bg-success text-on-success font-label text-label-md cursor-pointer"
                  >
                    Approve &amp; Restore
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveListing(item.id)}
                    className="px-gutter-md py-2 rounded border border-light-error text-light-error font-label text-label-md hover:bg-light-error-container/30 cursor-pointer"
                  >
                    Remove Listing
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
