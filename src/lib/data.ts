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
  { id: '1', name: 'Nonna\'s Pizzeria', description: 'Authentic Italian pizza and pasta.', cuisine: 'Italian', cardImageId: 'restaurant_1_card', heroImageId: 'restaurant_1_hero' },
  { id: '2', name: 'Sushi-Zen', description: 'Modern sushi and Japanese cuisine.', cuisine: 'Japanese', cardImageId: 'restaurant_2_card', heroImageId: 'restaurant_2_hero' },
  { id: '3', name: 'El Fuego', description: 'Spicy and flavorful Mexican street food.', cuisine: 'Mexican', cardImageId: 'restaurant_3_card', heroImageId: 'restaurant_3_hero' },
  { id: '4', name: 'The Burger Barn', description: 'Classic American burgers and shakes.', cuisine: 'American', cardImageId: 'restaurant_4_card', heroImageId: 'restaurant_4_hero' },
  { id: '5', name: 'Green Bowl', description: 'Fresh and healthy salads and smoothies.', cuisine: 'Healthy', cardImageId: 'restaurant_5_card', heroImageId: 'restaurant_5_hero' },
  { id: '6', name: 'Curry Palace', description: 'Rich and aromatic Indian curries.', cuisine: 'Indian', cardImageId: 'restaurant_6_card', heroImageId: 'restaurant_6_hero' },
];

const menus: Menu[] = [
  {
    restaurantId: '1',
    items: [
      { id: '101', name: 'Margherita Pizza', description: 'Classic tomato, mozzarella, and basil.', price: 12.99, imageId: 'menu_pizza' },
      { id: '102', name: 'Spaghetti Carbonara', description: 'Creamy pasta with pancetta and parmesan.', price: 15.99, imageId: 'menu_pasta' },
    ],
  },
  {
    restaurantId: '2',
    items: [
      { id: '201', name: 'Dragon Roll', description: 'Eel, crab, and avocado.', price: 14.50, imageId: 'menu_sushi' },
      { id: '202', name: 'Tonkotsu Ramen', description: 'Rich pork broth with noodles and chashu pork.', price: 16.00, imageId: 'menu_ramen' },
    ],
  },
  {
    restaurantId: '3',
    items: [
      { id: '301', name: 'Carne Asada Tacos', description: 'Grilled steak tacos with salsa and cilantro.', price: 11.99, imageId: 'menu_tacos' },
      { id: '302', name: 'Chicken Burrito', description: 'Large burrito with chicken, rice, and beans.', price: 13.50, imageId: 'menu_burrito' },
    ],
  },
  {
    restaurantId: '4',
    items: [
      { id: '401', name: 'Classic Cheeseburger', description: 'Beef patty, cheddar cheese, lettuce, and tomato.', price: 10.99, imageId: 'menu_burger' },
      { id: '402', name: 'Chili Dog', description: 'All-beef hot dog with homemade chili.', price: 8.99, imageId: 'menu_hotdog' },
    ],
  },
  {
    restaurantId: '5',
    items: [
      { id: '501', name: 'Quinoa Power Bowl', description: 'Quinoa, avocado, chickpeas, and mixed greens.', price: 13.00, imageId: 'menu_salad' },
      { id: '502', name: 'Green Detox Smoothie', description: 'Spinach, kale, apple, and banana.', price: 7.50, imageId: 'menu_smoothie' },
    ],
  },
  {
    restaurantId: '6',
    items: [
      { id: '601', name: 'Chicken Tikka Masala', description: 'Creamy tomato-based chicken curry.', price: 16.50, imageId: 'menu_curry' },
      { id: '602', name: 'Garlic Naan', description: 'Soft flatbread with garlic and butter.', price: 4.00, imageId: 'menu_naan' },
    ],
  },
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
      - Nonna's Pizzeria: Margherita Pizza
      - El Fuego: Carne Asada Tacos
      - Nonna's Pizzeria: Spaghetti Carbonara
      - The Burger Barn: Classic Cheeseburger
    `,
    restaurantRatings: `
      - Nonna's Pizzeria: 5 stars
      - El Fuego: 4 stars
      - The Burger Barn: 4 stars
    `,
    trendingCuisines: `
      - Japanese
      - Healthy
      - Indian
    `
};
