export type Lang = 'ta' | 'en';

export type EquipmentCategory = 'speakers' | 'amplifiers' | 'lighting' | 'mixers';

export interface LocalizedText {
  en: string;
  ta: string;
}

export interface CategoryOverview {
  id: EquipmentCategory;
  name: LocalizedText;
  tagline: LocalizedText;
  image: string;
}

export interface EquipmentSpec {
  label: LocalizedText;
  value: LocalizedText;
}

export interface ProductAnglePhoto {
  src: string;
  angleLabel: LocalizedText;
}

export interface EquipmentUnit {
  id: string;
  unitNumber: string;
  code: string;
  label: LocalizedText;
  note: LocalizedText;
  image: string;
  gallery: ProductAnglePhoto[];
  specs: EquipmentSpec[];
}

export interface EquipmentItem {
  id: string;
  sku: string;
  category: EquipmentCategory;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  image: string;
  gallery: ProductAnglePhoto[];
  powerRating: string;
  availableForSale: boolean;
  availableForRent: boolean;
  featured?: boolean;
  badge?: LocalizedText;
  specs: EquipmentSpec[];
  units: EquipmentUnit[];
}

export interface ContactPhoneEntry {
  id: string;
  label: LocalizedText;
  phone: string;
}

export interface WhatsAppNumberEntry {
  id: string;
  label: LocalizedText;
  number: string;
}

export interface WhatsAppGroupEntry {
  id: string;
  name: LocalizedText;
  link: string;
  groupNumber: string;
  description: LocalizedText;
}

export interface InstagramAccountEntry {
  id: string;
  name: LocalizedText;
  handle: string;
  url: string;
  description: LocalizedText;
}

export interface HeroShowcaseTab {
  id: string;
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  specLine: LocalizedText;
  image: string;
}

export interface BusinessInfo {
  brandName: LocalizedText;
  ownerTitle: LocalizedText;
  email: string;
  locationMapUrl: string;
  address: LocalizedText;
  hours: LocalizedText;
  serviceArea: LocalizedText;
  contactPhones: ContactPhoneEntry[];
  whatsappNumbers: WhatsAppNumberEntry[];
  whatsappGroups: WhatsAppGroupEntry[];
  instagramAccounts?: InstagramAccountEntry[];
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface SiteData {
  business: BusinessInfo;
  categories: CategoryOverview[];
  showcaseTabs: HeroShowcaseTab[];
  catalog: EquipmentItem[];
  faqs: FaqItem[];
}

export interface AuthUser {
  uid?: string;
  email: string;
  displayName: string;
  photoURL?: string | null;
  emailVerified?: boolean;
  providerId?: string;
  isAdmin: boolean;
}

export interface CallbackRequest {
  id: string;
  userEmail: string;
  name: string;
  phone: string;
  purpose: 'sale' | 'rent' | 'both';
  message: string;
  createdAt: string;
}
