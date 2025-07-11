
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
  sellerEmail: string;
  sellerPhone: string;
  sellerIsVerified?: boolean;
  isPremium?: boolean;
  views: number;
};

export type Review = {
    id: string;
    reviewerEmail: string;
    reviewedUserEmail: string;
    rating: number; // 1 to 5
    comment: string;
    createdAt: Date;
    sentiment?: 'Positive' | 'Negative' | 'Neutral'; // Made optional
};

export type User = {
  id: string;
  email: string;
  isVerified: boolean;
  status: 'active' | 'inactive';
  createdAt: Date;
};
