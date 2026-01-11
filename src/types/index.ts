export type PropertyType = 'office' | 'retail' | 'industrial' | 'investment' | 'land';
export type PropertyStatus = 'available' | 'pending' | 'sold' | 'leased';

export interface PropertyAddress {
  street: string;
  city: string;
  state: string;
  zip: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  address: PropertyAddress;
  type: PropertyType;
  status: PropertyStatus;
  sqft: number;
  price?: number;
  pricePerSqft?: number;
  leaseRate?: number;
  description: string;
  features: string[];
  images: string[];
  flyerPdf?: string;
  featured: boolean;
  createdAt: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}

export interface QuestionFormData {
  name: string;
  email: string;
  question: string;
}

export interface NavItem {
  label: string;
  href: string;
}
