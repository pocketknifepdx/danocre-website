import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatSqft(sqft: number): string {
  return new Intl.NumberFormat('en-US').format(sqft);
}

export function formatAddress(address: {
  street: string;
  city: string;
  state: string;
  zip: string;
}): string {
  return `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
}

export function getPropertyTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    office: 'Office',
    retail: 'Retail',
    industrial: 'Industrial',
    investment: 'Investment',
    land: 'Land',
  };
  return labels[type] || type;
}

export function getPropertyStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    available: 'Available',
    pending: 'Pending',
    sold: 'Sold',
    leased: 'Leased',
  };
  return labels[status] || status;
}
