import { FormEvent, useState } from 'react';
import {
  PAKISTAN_CONTACT_NUMBER,
  PAKISTAN_WHATSAPP_URL,
  formatPKR,
} from '../data/catalog';
import {
  EquipmentListing,
  EscrowOrder,
  InquiryMessage,
  UserSession,
} from '../types/marketplace';
import { SafeEquipmentMedia } from './SafeEquipmentMedia';

interface InspectionModalProps {
  listing: EquipmentListing;
  isSaved: boolean;
  user: UserSession | null;
  onClose: () => void;
  onToggleSave: (listingId: string) => void;
  onSendInquiry: (inquiry: Omit<InquiryMessage, 'id' | 'createdAt'>) => void;
  onCreateEscrowOrder: (order: Omit<EscrowOrder, 'id' | 'createdAt' | 'status'>) => EscrowOrder;
  onFlagListing: (listingId: string, reason: string) => void;
}

export function InspectionModal({
  listing,
  isSaved,
  user,
  onClose,
  onToggleSave,
  onSendInquiry,
  onCreateEscrowOrder,
  onFlagListing,
}: InspectionModalProps) {
  const [activeTab, setActiveTab] = useState<'specs' | 'inquiry' | 'escrow'>('specs');
  const [buyerName, setBuyerName] = useState(user?.name || '');
  const [buyerEmail, setBuyerEmail] = useState(user?.email || '');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState(
    `Assalam-o-Alaikum ${listing.sellerName}, I would like to confirm serial diagnostics and dispatch availability for ${listing.title} (${listing.modelNumber}).`
  );
  const [inquiryChannel, setInquiryChannel] = useState<'TECHVAULT Direct' | 'WhatsApp Concierge'>(
    'TECHVAULT Direct'
  );
  const [inquirySent, setInquirySent] = useState(false);

  const [shippingTier, setShippingTier] = useState<
    'Insured Air Cargo (TCS/Leopards)' | 'White-Glove Armored Crate'
  >('Insured Air Cargo (TCS/Leopards)');
  const [paymentMethod, setPaymentMethod] = useState<
    'TECHVAULT Escrow (IBFT / Raast)' | 'Cash on Delivery (COD)'
  >('TECHVAULT Escrow (IBFT / Raast)');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [escrowReceipt, setEscrowReceipt] = useState<EscrowOrder | null>(null);

  const [flagOpen, setFlagOpen] = useState(false);
  const [flagReason, setFlagReason] = useState('Serial verification discrepancy');
  const [flaggedSuccess, setFlaggedSuccess] = useState(false);

  const freeDeliveryThreshold = 1500000;
  const baseShippingFee = shippingTier === 'White-Glove Armored Crate' ? 12000 : 4500;
  const shippingFee =
    shippingTier === 'Insured Air Cargo (TCS/Leopards)' && listing.price >= freeDeliveryThreshold
      ? 0
      : baseShippingFee;
  const totalAmount = listing.price + shippingFee;

  function handleInquirySubmit(e: FormEvent) {
    e.preventDefault();
    onSendInquiry({
      listingId: listing.id,
      listingTitle: listing.title,
      sellerName: listing.sellerName,
      buyerName: buyerName.trim() || 'Pakistan Procurement Desk',
      buyerEmail: buyerEmail.trim() || 'procurement@company.pk',
      message: inquiryMessage.trim(),
      channel: inquiryChannel,
    });
    setInquirySent(true);
  }

  function handleEscrowSubmit(e: FormEvent) {
    e.preventDefault();
    const order = onCreateEscrowOrder({
      listingId: listing.id,
      listingTitle: listing.title,
      sellerName: listing.sellerName,
      amount: listing.price,
      shippingTier,
      shippingFee,
      total: totalAmount,
      paymentMethod,
      buyerName: buyerName.trim() || 'Enterprise Procurement PK',
      buyerPhone: buyerPhone.trim() || PAKISTAN_CONTACT_NUMBER,
      postalCode: postalCode.trim() || '75600',
      deliveryAddress: deliveryAddress.trim() || 'Clifton Block 4, Karachi, Pakistan',
    });
    setEscrowReceipt(order);
  }

  function handleFlagSubmit(e: FormEvent) {
    e.preventDefault();
    onFlagListing(listing.id, flagReason);
    setFlaggedSuccess(true);
    setFlagOpen(false);
  }

  const whatsappDirectUrl = `${PAKISTAN_WHATSAPP_URL}?text=${encodeURIComponent(
    `Hello TECHVAULT Pakistan, I am inquiring about ${listing.title} (${listing.modelNumber}) listed at ${formatPKR(listing.price)}.`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-xs flex items-center justify-center p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspection-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="bg-obsidian text-on-obsidian px-gutter-lg py-gutter-md border-b border-dark-outline-variant flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="font-mono text-mono-sm text-accent uppercase shrink-0">
              {listing.brand} · {listing.modelNumber}
            </span>
            <span className="text-dark-outline" aria-hidden="true">/</span>
            <span className="font-body text-body-sm text-dark-on-surface-variant truncate">
              {listing.category}
            </span>
          </div>
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(listing.id)}
              className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-1.5 rounded-sm border font-label text-label-sm transition-colors cursor-pointer ${
                isSaved
                  ? 'border-accent bg-accent text-on-accent'
                  : 'border-dark-outline-variant text-on-obsidian hover:border-accent'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {isSaved ? 'bookmark_added' : 'bookmark_add'}
              </span>
              <span>{isSaved ? 'Saved' : 'Save Watchlist'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close equipment inspection"
              className="w-9 h-9 rounded-sm border border-dark-outline-variant text-on-obsidian hover:border-accent flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Inspection Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[85vh] overflow-y-auto">
          {/* Left Visual & Seller Assurance */}
          <div className="lg:col-span-5 bg-light-surface-container-low p-gutter-lg border-b lg:border-b-0 lg:border-r border-light-outline-variant flex flex-col gap-gutter-md">
            <div className="relative aspect-[4/3] rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container">
              <SafeEquipmentMedia listing={listing} className="w-full h-full object-cover" />
              <span
                className={`absolute top-3 right-3 px-gutter-sm py-gutter-xs rounded-sm font-label text-label-sm ${
                  listing.condition === 'New'
                    ? 'bg-success text-on-success'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                }`}
              >
                {listing.condition}
              </span>
            </div>

            <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md text-light-on-surface">
                  {listing.sellerName}
                </span>
                <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                  {listing.sellerRating.toFixed(2)} ★
                </span>
              </div>
              <div className="flex items-center justify-between text-body-sm text-light-on-surface-variant">
                <span>{listing.location}</span>
                <span className="font-mono text-mono-sm tabular-nums">
                  {listing.sellerVerifiedSales} Verified Sales
                </span>
              </div>
              <div className="pt-gutter-xs border-t border-light-outline-variant flex items-center gap-gutter-xs text-body-sm text-success">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  qr_code_scanner
                </span>
                <span className="font-mono text-mono-sm">
                  Serial {listing.serialNumber} · Screened
                </span>
              </div>
              <div className="pt-gutter-xs border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Pakistan Concierge
                </span>
                <a
                  href={`tel:${PAKISTAN_CONTACT_NUMBER}`}
                  className="font-mono text-mono-sm text-light-secondary hover:underline tabular-nums"
                >
                  {PAKISTAN_CONTACT_NUMBER}
                </a>
              </div>
            </div>

            <div className="flex items-center justify-between pt-gutter-xs">
              <span className="font-mono text-mono-sm text-light-outline">{listing.postedDate}</span>
              {!flaggedSuccess ? (
                <button
                  type="button"
                  onClick={() => setFlagOpen((prev) => !prev)}
                  className="font-label text-label-sm text-light-on-surface-variant hover:text-light-error underline cursor-pointer"
                >
                  Report / Flag Listing
                </button>
              ) : (
                <span className="font-mono text-mono-sm text-warning">Flagged for Admin Review</span>
              )}
            </div>

            {flagOpen && (
              <form
                onSubmit={handleFlagSubmit}
                className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-sm"
              >
                <label className="font-label text-label-sm text-light-on-surface">
                  Moderation Flag Reason
                </label>
                <select
                  value={flagReason}
                  onChange={(e) => setFlagReason(e.target.value)}
                  className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-2 font-body text-body-sm"
                >
                  <option value="Serial verification discrepancy">Serial verification discrepancy</option>
                  <option value="Condition grade mismatch">Condition grade mismatch</option>
                  <option value="Pricing anomaly / duplicate SKU">Pricing anomaly / duplicate SKU</option>
                </select>
                <div className="flex justify-end gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setFlagOpen(false)}
                    className="px-gutter-sm py-1.5 rounded-sm border border-light-outline-variant font-label text-label-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-gutter-sm py-1.5 rounded-sm bg-light-error text-light-on-error font-label text-label-sm cursor-pointer"
                  >
                    Submit Flag
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Technical Specs, Direct Inquiry & Escrow / COD Checkout */}
          <div className="lg:col-span-7 p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 id="inspection-modal-title" className="font-display text-headline-lg text-light-on-surface text-balance">
                  {listing.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {listing.warrantyStatus}
                </p>
              </div>
              <div className="flex flex-col sm:items-end shrink-0">
                <span className="font-display text-headline-lg text-light-on-surface tabular-nums">
                  {formatPKR(listing.price)}
                </span>
                <span className="font-mono text-mono-sm text-light-secondary">
                  Escrow &amp; COD Eligible
                </span>
              </div>
            </div>

            {/* Action Tabs */}
            <div className="flex flex-wrap items-center gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
              <button
                type="button"
                onClick={() => setActiveTab('specs')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'specs'
                    ? 'bg-obsidian text-on-obsidian'
                    : 'bg-light-surface-container-low text-light-on-surface hover:border-accent'
                }`}
              >
                Technical Specs
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('inquiry')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'inquiry'
                    ? 'bg-obsidian text-on-obsidian'
                    : 'bg-light-surface-container-low text-light-on-surface hover:border-accent'
                }`}
              >
                Direct Seller Inquiry
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('escrow')}
                className={`px-gutter-md py-2 rounded-sm font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'escrow'
                    ? 'bg-accent text-on-accent'
                    : 'bg-light-surface-container-low text-light-on-surface hover:border-accent'
                }`}
              >
                Acquire via Escrow / COD
              </button>
            </div>

            {activeTab === 'specs' && (
              <div className="flex flex-col gap-gutter-md">
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  {listing.summary}
                </p>

                <div className="rounded-md border border-light-outline-variant divide-y divide-light-outline-variant">
                  {listing.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="px-gutter-md py-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs"
                    >
                      <span className="font-mono text-mono-sm text-light-outline uppercase">
                        {spec.label}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface font-medium sm:text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setActiveTab('escrow')}
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-label text-label-lg hover:bg-dark-secondary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      shield_lock
                    </span>
                    <span>Acquire via Escrow / COD</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('inquiry')}
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:border-accent transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      forum
                    </span>
                    <span>Message / WhatsApp</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'inquiry' && (
              <div className="flex flex-col gap-gutter-md">
                <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface">
                      Pakistan Direct Desk &amp; WhatsApp
                    </span>
                    <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                      {PAKISTAN_CONTACT_NUMBER} · Nationwide Dispatch Verification
                    </span>
                  </div>
                  <div className="flex items-center gap-gutter-sm shrink-0">
                    <a
                      href={`tel:${PAKISTAN_CONTACT_NUMBER}`}
                      className="px-gutter-sm py-1.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm hover:border-accent"
                    >
                      Call {PAKISTAN_CONTACT_NUMBER}
                    </a>
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-gutter-sm py-1.5 rounded-sm bg-success text-on-success font-label text-label-sm"
                    >
                      WhatsApp Desk
                    </a>
                  </div>
                </div>

                {inquirySent ? (
                  <div className="p-gutter-lg rounded-md bg-light-surface-container-low border border-success/40 flex flex-col gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm text-success">
                      <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                        check_circle
                      </span>
                      <h3 className="font-headline text-title-lg">
                        Inquiry Dispatched via {inquiryChannel}
                      </h3>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {listing.sellerName} and our Pakistan Concierge ({PAKISTAN_CONTACT_NUMBER}) have received your verification inquiry for {listing.title}.
                    </p>
                    <div>
                      <button
                        type="button"
                        onClick={() => setInquirySent(false)}
                        className="px-gutter-md py-2 rounded border border-light-outline-variant font-label text-label-md cursor-pointer"
                      >
                        Send Another Note
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="flex flex-col gap-gutter-md">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">Your Name</span>
                        <input
                          type="text"
                          required
                          value={buyerName}
                          onChange={(e) => setBuyerName(e.target.value)}
                          placeholder="Hamza Tariq"
                          className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                        />
                      </label>
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">Work Email</span>
                        <input
                          type="email"
                          required
                          value={buyerEmail}
                          onChange={(e) => setBuyerEmail(e.target.value)}
                          placeholder="procurement@studio.pk"
                          className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                        />
                      </label>
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface">Preferred Channel</span>
                      <div className="flex gap-gutter-sm">
                        {(['TECHVAULT Direct', 'WhatsApp Concierge'] as const).map((channel) => (
                          <button
                            key={channel}
                            type="button"
                            onClick={() => setInquiryChannel(channel)}
                            className={`px-gutter-md py-2 rounded-sm border font-label text-label-md cursor-pointer ${
                              inquiryChannel === channel
                                ? 'bg-obsidian text-on-obsidian border-obsidian'
                                : 'border-light-outline-variant text-light-on-surface hover:border-accent'
                            }`}
                          >
                            {channel}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-on-surface">Message to Seller</span>
                      <textarea
                        rows={3}
                        required
                        value={inquiryMessage}
                        onChange={(e) => setInquiryMessage(e.target.value)}
                        className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                      />
                    </label>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-gutter-lg py-2.5 rounded bg-obsidian text-on-obsidian font-label text-label-lg hover:bg-charcoal transition-colors cursor-pointer"
                      >
                        Send Direct Inquiry
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {activeTab === 'escrow' && (
              <div className="flex flex-col gap-gutter-md">
                {escrowReceipt ? (
                  <div className="p-gutter-lg rounded-md bg-obsidian text-on-obsidian border border-dark-outline-variant flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm border-b border-dark-outline-variant pb-gutter-sm">
                      <div className="flex items-center gap-gutter-sm text-accent">
                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                          verified
                        </span>
                        <h3 className="font-headline text-title-lg">
                          Order #{escrowReceipt.id} Confirmed
                        </h3>
                      </div>
                      <span className="font-mono text-mono-sm text-accent">
                        {escrowReceipt.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm text-body-sm">
                      <div>
                        <span className="text-dark-outline block font-mono text-mono-sm">HARDWARE</span>
                        <span>{escrowReceipt.listingTitle}</span>
                      </div>
                      <div>
                        <span className="text-dark-outline block font-mono text-mono-sm">SETTLEMENT METHOD</span>
                        <span>{escrowReceipt.paymentMethod}</span>
                      </div>
                      <div>
                        <span className="text-dark-outline block font-mono text-mono-sm">DISPATCH &amp; PHONE</span>
                        <span>{escrowReceipt.deliveryAddress} ({escrowReceipt.postalCode}) · {escrowReceipt.buyerPhone}</span>
                      </div>
                      <div>
                        <span className="text-dark-outline block font-mono text-mono-sm">TOTAL AMOUNT</span>
                        <span className="font-mono text-title-md text-accent tabular-nums">
                          {formatPKR(escrowReceipt.total)}
                        </span>
                      </div>
                    </div>
                    <p className="font-body text-body-sm text-dark-on-surface-variant">
                      For dispatch tracking across Pakistan, contact our concierge desk on {PAKISTAN_CONTACT_NUMBER}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleEscrowSubmit} className="flex flex-col gap-gutter-md">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">Recipient / Company</span>
                        <input
                          type="text"
                          required
                          value={buyerName}
                          onChange={(e) => setBuyerName(e.target.value)}
                          placeholder="Zainab Enterprises (Pvt) Ltd"
                          className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                        />
                      </label>
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">Mobile Phone (Pakistan)</span>
                        <input
                          type="tel"
                          required
                          value={buyerPhone}
                          onChange={(e) => setBuyerPhone(e.target.value)}
                          placeholder="0301-XXXXXXX"
                          className="rounded border border-light-outline-variant px-gutter-md py-2 font-mono text-mono-md focus:border-accent focus:outline-none"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">Settlement Method</span>
                        <select
                          value={paymentMethod}
                          onChange={(e) =>
                            setPaymentMethod(
                              e.target.value as 'TECHVAULT Escrow (IBFT / Raast)' | 'Cash on Delivery (COD)'
                            )
                          }
                          className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                        >
                          <option value="TECHVAULT Escrow (IBFT / Raast)">TECHVAULT Escrow (IBFT / Raast)</option>
                          <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
                        </select>
                      </label>
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">Courier Tier</span>
                        <select
                          value={shippingTier}
                          onChange={(e) =>
                            setShippingTier(
                              e.target.value as
                                | 'Insured Air Cargo (TCS/Leopards)'
                                | 'White-Glove Armored Crate'
                            )
                          }
                          className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                        >
                          <option value="Insured Air Cargo (TCS/Leopards)">
                            Insured Air Cargo — TCS / Leopards ({listing.price >= freeDeliveryThreshold ? 'Free' : 'PKR 4,500'})
                          </option>
                          <option value="White-Glove Armored Crate">
                            White-Glove Shock Crate (PKR 12,000)
                          </option>
                        </select>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                      <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">Delivery Address</span>
                        <input
                          type="text"
                          required
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="Suite 402, Clifton Block 4, Karachi"
                          className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                        />
                      </label>
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-md text-light-on-surface">Postal Code</span>
                        <input
                          type="text"
                          required
                          value={postalCode}
                          onChange={(e) => setPostalCode(e.target.value)}
                          placeholder="75600"
                          className="rounded border border-light-outline-variant px-gutter-md py-2 font-mono text-mono-md focus:border-accent focus:outline-none"
                        />
                      </label>
                    </div>

                    <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
                      <div className="flex justify-between font-body text-body-sm">
                        <span>Equipment Subtotal</span>
                        <span className="font-mono tabular-nums">{formatPKR(listing.price)}</span>
                      </div>
                      <div className="flex justify-between font-body text-body-sm">
                        <span>
                          {shippingTier} (Free Air Cargo above {formatPKR(freeDeliveryThreshold)})
                        </span>
                        <span className="font-mono tabular-nums">
                          {shippingFee === 0 ? 'FREE' : formatPKR(shippingFee)}
                        </span>
                      </div>
                      <div className="flex justify-between font-headline text-title-md pt-gutter-xs border-t border-light-outline-variant">
                        <span>Total Payable ({paymentMethod === 'Cash on Delivery (COD)' ? 'COD' : 'Escrow'})</span>
                        <span className="font-mono tabular-nums">{formatPKR(totalAmount)}</span>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-gutter-lg py-3 rounded bg-accent text-on-accent font-label text-label-lg hover:bg-dark-secondary transition-colors cursor-pointer"
                      >
                        {paymentMethod === 'Cash on Delivery (COD)'
                          ? 'Confirm COD Dispatch'
                          : 'Authorize Escrow Settlement'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
