export enum ClothingCategory {
  WOMEN = 'Women',
  MEN = 'Men',
  KIDS = 'Kids',
}

export enum ClothingSize {
  XS = 'XS',
  S = 'S',
  M = 'M',
  L = 'L',
  XL = 'XL',
  XXL = 'XXL',
}

export enum GarmentCondition {
  NEW_WITH_TAGS = 'New with Tags',
  LIKE_NEW = 'Excellent · Like New',
  GENTLY_USED = 'Very Good · Gently Used',
}

export enum DonationStatus {
  PENDING = 'Under Review',
  APPROVED = 'Acceptable',
  REJECTED = 'Rejected',
}

export enum OrderStatus {
  RECEIVED = 'Request Received',
  UNDER_REVIEW = 'Under Review',
  APPROVED = 'Approved',
  DELIVERING = 'Delivering',
  DELIVERED = 'Delivered',
}

export interface DonationItem {
  id: string;
  title: string;
  category: ClothingCategory;
  size: ClothingSize;
  condition?: GarmentCondition;
  donorName: string;
  city: string;
  pickupAddress?: string;
  description: string;
  imageUrl?: string;
  images?: string[];
  status: DonationStatus;
  adminNote?: string;
  createdAt: string;
  claimedByRequestId?: string;
}

export interface BeneficiaryRequest {
  id: string;
  beneficiaryName: string;
  city: string;
  phone: string;
  address?: string;
  category: ClothingCategory;
  size: ClothingSize;
  itemId?: string;
  itemTitle: string;
  notes: string;
  status: OrderStatus;
  createdAt: string;
}

export enum UserRole {
  DONOR = 'Doner',
  BENEFICIARY = 'Shoping',
}

export interface PlatformUser {
  id: string;
  name: string;
  city: string;
  phone?: string;
  email?: string;
  role: UserRole;
  count: number;
  joinedAt: string;
}
