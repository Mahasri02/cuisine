import { PlaceHolderImages, type ImagePlaceholder } from './placeholder-images';

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  cuisine: string;
  cardImageId: string;
  heroImageId: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
}

export interface Menu {
  restaurantId: string;
  items: MenuItem[];
}

const restaurants: Restaurant[] = [
  { id: '1', name: 'Curry Palace', description: 'Rich and aromatic Indian curries.', cuisine: 'Indian', cardImageId: 'restaurant_6_card', heroImageId: 'restaurant_6_hero' },
  { id: '2', name: 'Mumbai Spice', description: 'Authentic flavors from the heart of Mumbai.', cuisine: 'Indian', cardImageId: 'restaurant_1_card', heroImageId: 'restaurant_1_hero' },
  { id: '4', name: 'Goa\'s Coastal Grill', description: 'Sizzling seafood and coastal Indian specialties.', cuisine: 'Indian', cardImageId: 'restaurant_3_card', heroImageId: 'restaurant_3_hero' },
  { id: '5', name: 'Punjab Tadka', description: 'Hearty and rustic flavors of Punjabi cuisine.', cuisine: 'Indian', cardImageId: 'restaurant_4_card', heroImageId: 'restaurant_4_hero' },
  { id: '6', name: 'Chennai Express', description: 'Delicious and authentic South Indian food.', cuisine: 'Indian', cardImageId: 'restaurant_5_card', heroImageId: 'restaurant_5_hero' },
  { id: '7', name: 'Indian Thali', description: 'A complete meal with a variety of Indian dishes.', cuisine: 'Indian', cardImageId: 'restaurant_7_card', heroImageId: 'restaurant_7_hero' },
];

const menus: Menu[] = [
  {
    restaurantId: '1',
    items: [
      { id: '101', name: 'Chicken Tikka Masala', description: 'Creamy tomato-based chicken curry.', price: 1370, imageId: 'menu_curry' },
      { id: '102', name: 'Garlic Naan', description: 'Soft flatbread with garlic and butter.', price: 330, imageId: 'menu_naan' },
      { id: '103', name: 'Samosa', description: 'Crispy pastry filled with spiced potatoes and peas.', price: 415, imageId: 'menu_samosa' },
    ],
  },
  {
    restaurantId: '2',
    items: [
      { id: '201', name: 'Pav Bhaji', description: 'Spicy mashed vegetable curry served with soft bread rolls.', price: 1120, imageId: 'menu_pav_bhaji' },
      { id: '202', name: 'Vada Pav', description: 'Deep-fried potato dumpling inside a bread bun.', price: 665, imageId: 'menu_vada_pav' },
    ],
  },
  {
    restaurantId: '4',
    items: [
      { id: '401', name: 'Fish Curry', description: 'Tangy and spicy fish curry from the Goan coast.', price: 1535, imageId: 'menu_fish_curry' },
      { id: '402', name: 'Prawn Balchão', description: 'A fiery and tangy prawn pickle-curry.', price: 1660, imageId: 'menu_prawn_balchao' },
    ],
  },
  {
    restaurantId: '5',
    items: [
      { id: '501', name: 'Sarson ka Saag', description: 'Traditional mustard leaf curry with cornbread.', price: 1245, imageId: 'menu_sarson_ka_saag' },
      { id: '502', name: 'Chole Bhature', description: 'Spicy chickpeas with fluffy fried bread.', price: 915, imageId: 'menu_chole_bhature' },
    ],
  },
  {
    restaurantId: '6',
    items: [
      { id: '601', name: 'Masala Dosa', description: 'Crispy crepe with a spicy potato filling.', price: 150, imageId: 'menu_masala_dosa' },
      { id: '602', name: 'Idli Sambar', description: 'Steamed rice cakes with a lentil-based vegetable stew.', price: 75, imageId: 'menu_idli_sambar' },
    ],
  },
  {
    restaurantId: '7',
    items: [
      { id: '701', name: 'Tandoori Chicken', description: 'Chicken marinated in yogurt and spices, cooked in a tandoor.', price: 1200, imageId: 'menu_tandoori_chicken' },
      { id: '702', name: 'Paneer Tikka', description: 'Cubes of paneer marinated in spices and grilled in a tandoor.', price: 950, imageId: 'menu_paneer_tikka' },
    ],
  }
];

export function getRestaurants(): Restaurant[] {
  return restaurants;
}

export function getRestaurantById(id: string): Restaurant | undefined {
  return restaurants.find(r => r.id === id);
}

export function getMenuByRestaurantId(restaurantId: string): MenuItem[] {
  return menus.find(m => m.restaurantId === restaurantId)?.items || [];
}

export function getImageById(id: string): ImagePlaceholder | undefined {
  return PlaceHolderImages.find(img => img.id === id);
}

// Mock data for AI recommendations
export const mockUserContext = {
    userOrderHistory: `
      - Curry Palace: Chicken Tikka Masala
      - Mumbai Spice: Pav Bhaji
      - Punjab Tadka: Sarson ka Saag
    `,
    restaurantRatings: `
      - Curry Palace: 5 stars
      - Mumbai Spice: 4 stars
      - Punjab Tadka: 4 stars
    `,
    trendingCuisines: `
      - South Indian
      - Bengali
      - Gujarati
    `
};
