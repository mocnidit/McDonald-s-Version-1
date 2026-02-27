export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: MenuCategory;
  calories: number;
  badges?: string[];
}

export type MenuCategory = 
  | 'Burgers' 
  | 'Chicken' 
  | 'Breakfast' 
  | 'Sides' 
  | 'Desserts' 
  | 'Drinks' 
  | 'McCafé' 
  | 'Happy Meal';

export interface Deal {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  expiresAt: string;
  appExclusive?: boolean;
}

export interface Store {
  id: string;
  name: string;
  address: string;
  distance: string;
  hours: string;
  features: string[];
}
