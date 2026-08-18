export type ChannelId = 'facebook' | 'instagram' | 'whatsapp' | 'mercadolivre' | 'forms' | 'shopee';

export interface ChannelInfo {
  id: ChannelId;
  name: string;
  shortName: string;
  tagline: string;
  url: string;
  iconName: string;
  bgColor: string;
  textColor: string;
  hoverBg: string;
  borderColor: string;
  badge?: string;
  ctaText: string;
  description: string;
  ratingText?: string;
  followersOrSales?: string;
}

export type GalaxySeries = 'all' | 's_series' | 'z_series' | 'a_series' | 'accessories';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface SamsungProduct {
  id: string;
  name: string;
  series: GalaxySeries;
  seriesLabel: string;
  tagline: string;
  description: string;
  priceOriginal: number;
  pricePromo: number;
  pixDiscountPercent: number; // e.g. 10%
  installmentsCount: number; // e.g. 12
  isNew?: boolean;
  isBestSeller?: boolean;
  isSpecialOffer?: boolean;
  images: {
    primary: string;
    secondary?: string;
  };
  colors: ProductColor[];
  storageOptions: string[];
  specs: {
    screen: string;
    camera: string;
    processor: string;
    battery: string;
    ram: string;
    connectivity: string;
  };
  highlights: string[];
  stockStatus: 'in_stock' | 'few_units' | 'pre_order';
  rating: number;
  reviewsCount: number;
  links: {
    whatsappMsg: string;
    mercadolivre?: string;
    shopee?: string;
    formsPrefill?: string;
    instagramPost?: string;
    facebookPost?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  product: string;
  date: string;
  rating: number;
  comment: string;
  avatar: string;
  channelUsed: ChannelId;
  verified: boolean;
}

export interface LeadFormData {
  fullName: string;
  phone: string;
  email: string;
  modelInterest: string;
  storage: string;
  paymentMethod: 'pix' | 'cartao_12x' | 'troca_smart' | 'boleto';
  state: string;
  preferredChannel: ChannelId;
  message?: string;
  hasTradeIn: boolean;
  tradeInModel?: string;
}

export interface StoreConfig {
  storeName: string;
  slogan: string;
  phoneDisplay: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  instagramUrl: string;
  facebookUrl: string;
  mercadoLivreUrl: string;
  shopeeUrl: string;
  googleFormsUrl: string;
}
