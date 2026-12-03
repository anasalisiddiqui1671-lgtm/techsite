import { useState } from 'react';
import { EquipmentListing } from '../types/marketplace';

interface SafeEquipmentMediaProps {
  listing: Pick<EquipmentListing, 'title' | 'brand' | 'modelNumber' | 'category' | 'imageUrl'>;
  alt?: string;
  className?: string;
}

const CATEGORY_ICON_MAP: Record<string, string> = {
  'Laptops & Notebooks': 'laptop_mac',
  'Desktop Computers': 'desktop_windows',
  'Servers & Workstations': 'dns',
  'Monitors & Displays': 'monitor',
  'Printers & Scanners': 'print',
  'Networking Equipment': 'router',
  'Storage Devices': 'hard_drive',
  'Computer Accessories': 'keyboard',
  'Graphics Cards': 'memory',
  'Processors & Components': 'developer_board',
  'UPS & Power Solutions': 'battery_charging_full',
  'Other IT Equipment': 'devices_other',
};

export function SafeEquipmentMedia({ listing, alt, className = 'w-full h-full object-cover' }: SafeEquipmentMediaProps) {
  const [failed, setFailed] = useState(false);

  if (listing.imageUrl && !failed) {
    return (
      <img
        src={listing.imageUrl}
        alt={alt || listing.title}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  const iconName = CATEGORY_ICON_MAP[listing.category] || 'devices_other';

  return (
    <div className="w-full h-full bg-charcoal text-on-charcoal flex flex-col justify-between p-gutter-lg relative overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 20%, rgba(197, 160, 89, 0.35), transparent 55%), linear-gradient(to right, rgba(229,225,228,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(229,225,228,0.08) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 28px 28px, 28px 28px',
        }}
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
          {listing.brand}
        </span>
        <span className="font-mono text-mono-sm text-dark-outline">
          {listing.modelNumber}
        </span>
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center gap-gutter-sm my-auto">
        <div className="w-16 h-16 rounded-md bg-obsidian border border-dark-outline-variant flex items-center justify-center">
          <span className="material-symbols-outlined text-[32px] text-accent" aria-hidden="true">
            {iconName}
          </span>
        </div>
        <span className="font-mono text-mono-sm text-dark-on-surface-variant text-center max-w-[220px] truncate">
          {listing.category}
        </span>
      </div>
      <div className="relative z-10 border-t border-dark-outline-variant pt-gutter-xs flex items-center justify-between text-mono-sm font-mono text-dark-outline">
        <span>TECHVAULT STUDIO SPEC</span>
        <span className="text-accent">VERIFIED</span>
      </div>
    </div>
  );
}
