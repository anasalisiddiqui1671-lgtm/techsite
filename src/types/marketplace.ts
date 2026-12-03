export type EquipmentCondition = 'New' | 'Refurbished' | 'Used';

export type ListingStatus = 'active' | 'draft' | 'flagged' | 'removed';

export interface CategoryInfo {
  id: string;
  name: string;
  icon: string;
  baseCount: number;
}

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface EquipmentListing {
  id: string;
  title: string;
  brand: string;
  modelNumber: string;
  category: string;
  condition: EquipmentCondition;
  price: number;
  location: string;
  sellerId: string;
  sellerName: string;
  sellerRating: number;
  sellerVerifiedSales: number;
  postedDate: string;
  featured?: boolean;
  recent?: boolean;
  imageUrl?: string;
  serialNumber: string;
  serialVerified: boolean;
  warrantyStatus: string;
  summary: string;
  specs: TechnicalSpec[];
  status: ListingStatus;
  flagReason?: string;
}

export interface SellerProfile {
  id: string;
  name: string;
  rating: number;
  location: string;
  specialty: string;
  verifiedSales: number;
  kybStatus: 'KYB Tier-1 Verified' | 'KYB Verified';
  responseTime: string;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  company: string;
  role: 'buyer' | 'seller' | 'admin';
  location: string;
}

export interface InquiryMessage {
  id: string;
  listingId: string;
  listingTitle: string;
  sellerName: string;
  buyerName: string;
  buyerEmail: string;
  message: string;
  channel: 'TECHVAULT Direct' | 'WhatsApp Concierge';
  createdAt: string;
}

export interface EscrowOrder {
  id: string;
  listingId: string;
  listingTitle: string;
  sellerName: string;
  amount: number;
  shippingTier: 'Insured Air Cargo (TCS/Leopards)' | 'White-Glove Armored Crate';
  shippingFee: number;
  total: number;
  paymentMethod: 'TECHVAULT Escrow (IBFT / Raast)' | 'Cash on Delivery (COD)';
  buyerName: string;
  buyerPhone: string;
  postalCode: string;
  deliveryAddress: string;
  createdAt: string;
  status: string;
}

export type ActiveOverlayView =
  | null
  | 'browse'
  | 'sell'
  | 'auth'
  | 'seller-dashboard'
  | 'watchlist'
  | 'admin-moderation';
