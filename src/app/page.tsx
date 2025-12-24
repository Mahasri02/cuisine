import { RestaurantCard } from "@/components/RestaurantCard";
import { getRestaurants, type Restaurant } from "@/lib/data";

export default function Home() {
  const restaurants = getRestaurants().filter(r => r.cuisine === 'Indian');

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-foreground">
          Welcome to Cuisine Shuttle
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Your next favorite Indian meal is just a click away.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {restaurants.map((restaurant: Restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
}