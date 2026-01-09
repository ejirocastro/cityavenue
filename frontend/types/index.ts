// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: ProductCategory;
  inStock: boolean;
  featured?: boolean;
  specifications?: ProductSpecification[];
}

export interface ProductSpecification {
  key: string;
  value: string;
}

export type ProductCategory =
  | 'chandelier'
  | 'pendant'
  | 'wall-sconce'
  | 'table-lamp'
  | 'floor-lamp';

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

// Section Types
export interface SectionProps {
  className?: string;
  id?: string;
}

// Animation Types
export interface AnimationConfig {
  duration?: number;
  delay?: number;
  threshold?: number;
}

// Footer Types
export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterLink {
  label: string;
  href: string;
}

// Contact Types
export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  location: string;
}

// Newsletter Types
export interface NewsletterFormData {
  email: string;
}
