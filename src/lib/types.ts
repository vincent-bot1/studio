
export type AdCategory = 'Phones' | 'Furniture' | 'Electronics' | 'Vehicles' | 'Fashion' | 'Other';
export type AdLocation = 'Nairobi' | 'Mombasa' | 'Kisumu' | 'Nakuru' | 'Eldoret';

export type Ad = {
  id: string;
  title: string;
  description: string;
  price: number;
  category: AdCategory;
  location: AdLocation;
  images: string[];
  sellerPhone: string;
  sellerIsVerified?: boolean;
  isPremium?: boolean;
  views: number;
};
