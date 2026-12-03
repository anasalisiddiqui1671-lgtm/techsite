import { FormEvent, useState } from 'react';
import { HARDWARE_CATEGORIES } from '../data/catalog';
import { EquipmentCondition, EquipmentListing, UserSession } from '../types/marketplace';
import { EquipmentCard } from './EquipmentCard';

interface SellFlowModalProps {
  user: UserSession | null;
  editingListing: EquipmentListing | null;
  onClose: () => void;
  onSaveListing: (listing: EquipmentListing) => void;
}

export function SellFlowModal({
  user,
  editingListing,
  onClose,
  onSaveListing,
}: SellFlowModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [title, setTitle] = useState(editingListing?.title || '');
  const [brand, setBrand] = useState(editingListing?.brand || '');
  const [modelNumber, setModelNumber] = useState(editingListing?.modelNumber || '');
  const [category, setCategory] = useState(editingListing?.category || HARDWARE_CATEGORIES[0].name);
  const [condition, setCondition] = useState<EquipmentCondition>(editingListing?.condition || 'Refurbished');

  const [price, setPrice] = useState(editingListing?.price ? String(editingListing.price) : '');
  const [location, setLocation] = useState(editingListing?.location || user?.location || 'Karachi, PK');
  const [serialNumber, setSerialNumber] = useState(editingListing?.serialNumber || '');
  const [warrantyStatus, setWarrantyStatus] = useState(
    editingListing?.warrantyStatus || 'TECHVAULT Pakistan 90-Day Diagnostic Guarantee'
  );
  const [summary, setSummary] = useState(editingListing?.summary || '');
  const [spec1Label, setSpec1Label] = useState(editingListing?.specs[0]?.label || 'Processor / Core');
  const [spec1Value, setSpec1Value] = useState(editingListing?.specs[0]?.value || '');
  const [spec2Label, setSpec2Label] = useState(editingListing?.specs[1]?.label || 'Memory / Capacity');
  const [spec2Value, setSpec2Value] = useState(editingListing?.specs[1]?.value || '');

  const parsedPrice = Math.max(5000, Number(price) || 350000);
  const sellerName = user?.company || user?.name || 'Verified Pakistan Partner';

  function buildListingObject(status: 'active' | 'draft'): EquipmentListing {
    return {
      id: editingListing?.id || `tv-custom-${Date.now()}`,
      title: title.trim() || 'Enterprise Hardware Unit',
      brand: brand.trim() || 'Custom OEM',
      modelNumber: (modelNumber.trim() || 'OEM-2026').toUpperCase(),
      category,
      condition,
      price: parsedPrice,
      location: location.trim() || 'Karachi, PK',
      sellerId: user?.id || 'seller-custom',
      sellerName,
      sellerRating: 4.95,
      sellerVerifiedSales: 18,
      postedDate: 'Posted Dec 2, 2026',
      recent: status === 'active',
      imageUrl: editingListing?.imageUrl,
      serialNumber: (serialNumber.trim() || `TV-PK-${Math.floor(100000 + Math.random() * 900000)}`).toUpperCase(),
      serialVerified: true,
      warrantyStatus: warrantyStatus.trim() || 'TECHVAULT Diagnostic Guarantee',
      summary:
        summary.trim() ||
        'Enterprise-grade hardware inspected and cleared for nationwide Pakistan escrow or COD dispatch.',
      specs: [
        { label: spec1Label.trim() || 'Architecture', value: spec1Value.trim() || 'Enterprise Grade' },
        { label: spec2Label.trim() || 'Configuration', value: spec2Value.trim() || 'Verified Spec' },
      ],
      status,
    };
  }

  function handleStep1Next(e: FormEvent) {
    e.preventDefault();
    setStep(2);
  }

  function handleStep2Next(e: FormEvent) {
    e.preventDefault();
    setStep(3);
  }

  const previewListing = buildListingObject('active');

  return (
    <div
      className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-xs flex items-center justify-center p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sell-flow-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-obsidian text-on-obsidian px-gutter-lg py-gutter-md border-b border-dark-outline-variant flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col">
            <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
              Multi-Step Equipment Listing Flow · Step {step} of 3
            </span>
            <h2 id="sell-flow-title" className="font-display text-headline-md text-on-obsidian">
              {editingListing ? 'Edit Equipment Ad' : 'Publish Verified Equipment'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close listing flow"
            className="w-9 h-9 rounded-sm border border-dark-outline-variant text-on-obsidian hover:border-accent flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-3 border-b border-light-outline-variant bg-light-surface-container-low">
          {[
            { num: 1, label: '01. Hardware Identity' },
            { num: 2, label: '02. Serial & Specs' },
            { num: 3, label: '03. Live Preview' },
          ].map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => {
                if (item.num <= step) setStep(item.num as 1 | 2 | 3);
              }}
              className={`py-gutter-sm px-gutter-md font-label text-label-md text-center border-b-2 transition-colors ${
                step === item.num
                  ? 'border-accent text-light-on-surface bg-light-surface-container-lowest'
                  : 'border-transparent text-light-outline'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Step Content */}
        <div className="p-gutter-lg max-h-[75vh] overflow-y-auto">
          {step === 1 && (
            <form onSubmit={handleStep1Next} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Equipment Title</span>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. NVIDIA H100 PCIe 80GB Compute Accelerator"
                  className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Manufacturer / Brand</span>
                  <input
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Apple, Dell EMC, NVIDIA, Cisco..."
                    className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Model / Part Number</span>
                  <input
                    type="text"
                    required
                    value={modelNumber}
                    onChange={(e) => setModelNumber(e.target.value)}
                    placeholder="e.g. 900-21010-0000-000"
                    className="rounded border border-light-outline-variant px-gutter-md py-2 font-mono text-mono-md focus:border-accent focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Hardware Vertical</span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                  >
                    {HARDWARE_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Condition Grade</span>
                  <div className="grid grid-cols-3 gap-gutter-xs">
                    {(['New', 'Refurbished', 'Used'] as const).map((cond) => (
                      <button
                        key={cond}
                        type="button"
                        onClick={() => setCondition(cond)}
                        className={`py-2 rounded-sm border font-label text-label-md cursor-pointer ${
                          condition === cond
                            ? 'bg-obsidian text-on-obsidian border-obsidian'
                            : 'border-light-outline-variant text-light-on-surface hover:border-accent'
                        }`}
                      >
                        {cond}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-gutter-md border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => {
                    onSaveListing(buildListingObject('draft'));
                    onClose();
                  }}
                  className="px-gutter-md py-2 rounded border border-light-outline-variant font-label text-label-md hover:border-accent cursor-pointer"
                >
                  Save Draft
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-2.5 rounded bg-accent text-on-accent font-label text-label-lg hover:bg-dark-secondary transition-colors cursor-pointer"
                >
                  Continue to Diagnostics
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleStep2Next} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Asking Price (PKR)</span>
                  <input
                    type="number"
                    min={5000}
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="450000"
                    className="rounded border border-light-outline-variant px-gutter-md py-2 font-mono text-mono-md focus:border-accent focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">City (Pakistan)</span>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Karachi, PK"
                    className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Serial Number</span>
                  <input
                    type="text"
                    required
                    value={serialNumber}
                    onChange={(e) => setSerialNumber(e.target.value)}
                    placeholder="SN-88412-PK"
                    className="rounded border border-light-outline-variant px-gutter-md py-2 font-mono text-mono-md focus:border-accent focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Warranty &amp; Audit Notes</span>
                <input
                  type="text"
                  value={warrantyStatus}
                  onChange={(e) => setWarrantyStatus(e.target.value)}
                  className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <input
                    type="text"
                    value={spec1Label}
                    onChange={(e) => setSpec1Label(e.target.value)}
                    placeholder="Spec Label 1"
                    className="rounded-sm border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-mono-sm"
                  />
                  <input
                    type="text"
                    value={spec1Value}
                    onChange={(e) => setSpec1Value(e.target.value)}
                    placeholder="e.g. Dual Intel Xeon Gold 6430"
                    className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <input
                    type="text"
                    value={spec2Label}
                    onChange={(e) => setSpec2Label(e.target.value)}
                    placeholder="Spec Label 2"
                    className="rounded-sm border border-light-outline-variant px-gutter-sm py-1.5 font-mono text-mono-sm"
                  />
                  <input
                    type="text"
                    value={spec2Value}
                    onChange={(e) => setSpec2Value(e.target.value)}
                    placeholder="e.g. 512 GB DDR5 ECC"
                    className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Technical Summary</span>
                <textarea
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Describe diagnostic stress-test results, thermal stability, and included accessories..."
                  className="rounded border border-light-outline-variant px-gutter-md py-2 font-body text-body-md focus:border-accent focus:outline-none"
                />
              </label>

              <div className="flex items-center justify-between pt-gutter-md border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-gutter-md py-2 rounded border border-light-outline-variant font-label text-label-md hover:border-accent cursor-pointer"
                >
                  Back
                </button>
                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => {
                      onSaveListing(buildListingObject('draft'));
                      onClose();
                    }}
                    className="px-gutter-md py-2 rounded border border-light-outline-variant font-label text-label-md hover:border-accent cursor-pointer"
                  >
                    Save Draft
                  </button>
                  <button
                    type="submit"
                    className="px-gutter-lg py-2.5 rounded bg-accent text-on-accent font-label text-label-lg hover:bg-dark-secondary transition-colors cursor-pointer"
                  >
                    Preview Listing
                  </button>
                </div>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
              <div className="md:col-span-6">
                <EquipmentCard
                  listing={previewListing}
                  isSaved={false}
                  onToggleSave={() => {}}
                  onInspect={() => {}}
                />
              </div>

              <div className="md:col-span-6 flex flex-col gap-gutter-md">
                <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-xs text-success">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      qr_code_scanner
                    </span>
                    <span className="font-label text-label-md">Serial Screening Passed</span>
                  </div>
                  <p className="font-mono text-mono-sm text-light-on-surface-variant">
                    SN: {previewListing.serialNumber} · Seller: {previewListing.sellerName}
                  </p>
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant">
                  Publishing makes this equipment immediately discoverable across Pakistan in search, category verticals, and your Seller Dashboard.
                </p>

                <div className="flex flex-col gap-gutter-sm pt-gutter-sm">
                  <button
                    type="button"
                    onClick={() => {
                      onSaveListing(buildListingObject('active'));
                      onClose();
                    }}
                    className="w-full py-3 rounded bg-accent text-on-accent font-label text-label-lg hover:bg-dark-secondary transition-colors cursor-pointer"
                  >
                    Publish Verified Equipment
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveListing(buildListingObject('draft'));
                      onClose();
                    }}
                    className="w-full py-2.5 rounded border border-light-outline-variant text-light-on-surface font-label text-label-md hover:border-accent cursor-pointer"
                  >
                    Save as Draft for Later
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full py-2 font-label text-label-sm text-light-secondary hover:underline cursor-pointer"
                  >
                    Back to Edit Specs
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
