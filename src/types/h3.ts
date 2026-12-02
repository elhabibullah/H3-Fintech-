export type Language = 'en' | 'ar';
export type CardTheme = 'gold' | 'silver' | 'black' | 'green' | 'white';
export type CardBrand = 'VISA' | 'MASTERCARD';
export type CardCategory = 'DEBIT' | 'CREDIT';
export type CurrencyCode = 'SAR' | 'USD' | 'AED' | 'EUR' | 'GBP' | 'QAR';

export interface H3Card {
  id: string;
  number: string;
  expiry: string;
  cvv: string;
  type: CardBrand;
  category: CardCategory;
  theme: CardTheme;
  frozen?: boolean;
  label?: string;
}

export interface H3Transaction {
  id: string;
  title: string;
  titleAr: string;
  counterparty: string;
  date: string;
  timestamp: string;
  amount: number;
  currency: CurrencyCode;
  type: 'in' | 'out';
  category: 'sukuk' | 'zakat' | 'merchant' | 'transfer' | 'fx';
  status: 'Completed' | 'Verified';
  reference: string;
  shariaNote: string;
}

export interface H3User {
  uid: string;
  firstName: string;
  lastName: string;
  dob: string;
  calendarType: 'Gregorian' | 'Hijri';
  telephone: string;
  address: string;
  city: string;
  province: string;
  country: string;
  postalCode: string;
  iban: string;
  profileImage?: string;
  cards: H3Card[];
  balance: number;
  sukukHoldings: number;
  zakatContributedYTD: number;
}
