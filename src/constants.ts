import { MenuItem, Deal, Store } from './types';

export const BRAND_COLORS = {
  RED: '#DA291C',
  YELLOW: '#FFC72C',
  CREAM: '#FFF5CC',
  DARK: '#292929',
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Big Mac®',
    description: 'Two 100% beef patties, a slice of cheese, lettuce, onion and pickles and the unbeatable Big Mac® sauce.',
    price: 5.49,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800',
    category: 'Burgers',
    calories: 550,
    badges: ['Most Popular'],
  },
  {
    id: '2',
    name: 'Quarter Pounder® with Cheese',
    description: 'A 100% beef patty with two slices of cheese, onions, pickles, mustard and a dollop of tomato ketchup in a sesame seed bun.',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    category: 'Burgers',
    calories: 520,
  },
  {
    id: '3',
    name: '6pc Chicken McNuggets®',
    description: '6 pieces of tender chicken in a crisp coating, served with your choice of dip.',
    price: 4.29,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800',
    category: 'Chicken',
    calories: 259,
  },
  {
    id: '4',
    name: 'McChicken® Sandwich',
    description: 'Crispy coated chicken with lettuce and sandwich sauce in a sesame seed bun.',
    price: 4.49,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=800',
    category: 'Chicken',
    calories: 388,
  },
  {
    id: '5',
    name: 'Egg McMuffin®',
    description: 'A free-range egg, a slice of cheese and a slice of Canadian-style bacon in a toasted English muffin.',
    price: 3.29,
    image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&q=80&w=800',
    category: 'Breakfast',
    calories: 310,
  },
  {
    id: '6',
    name: 'Large Fries',
    description: 'Fluffy on the inside and crispy on the outside, our world-famous fries are made with quality potatoes.',
    price: 2.19,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800',
    category: 'Sides',
    calories: 444,
  },
];

export const DEALS: Deal[] = [
  {
    id: 'd1',
    title: '£1.99 Big Mac®',
    description: 'Get a Big Mac® for just £1.99 when you order through the app.',
    price: 1.99,
    originalPrice: 5.49,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800',
    expiresAt: '2026-03-01T23:59:59Z',
    appExclusive: true,
  },
  {
    id: 'd2',
    title: 'Free Fries Friday',
    description: 'Get a free medium fries with any purchase over £10.',
    price: 0,
    originalPrice: 1.89,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800',
    expiresAt: '2026-02-28T23:59:59Z',
  },
];

export const STORES: Store[] = [
  {
    id: 's1',
    name: 'London - Leicester Square',
    address: 'Leicester Square, London WC2H 7LE',
    distance: '0.2 miles',
    hours: 'Open 24 Hours',
    features: ['Drive Thru', 'McCafe', 'Playplace'],
  },
  {
    id: 's2',
    name: 'London - Oxford Street',
    address: '184-186 Oxford St, London W1D 1NN',
    distance: '0.8 miles',
    hours: '6:00 AM - 11:00 PM',
    features: ['McCafe', 'Digital Kiosks'],
  },
];
