import Image from "next/image";
import { notFound } from "next/navigation";
import { getRestaurantById, getMenuByRestaurantId, getImageById } from "@/lib/data";
import { MenuItemCard } from "@/components/MenuItemCard";
import { Badge } from "@/components/ui/badge";

interface RestaurantPageProps {
  params: {
    id: string;
  };
}

export default function RestaurantPage({ params }: RestaurantPageProps) {
  const restaurant = getRestaurantById(params.id);
  
  if (!restaurant) {
    notFound();
  }

  const menu = getMenuByRestaurantId(params.id);
  const heroImage = getImageById(restaurant.heroImageId);

  return (
    <div className="space-y-12">
      <section className="relative h-64 md:h-80 w-full -mx-4 sm:-mx-6 lg:-mx-8 -mt-8 rounded-b-lg overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20 flex flex-col items-center justify-center text-center p-4">
          <Badge variant="secondary" className="mb-2 bg-background/80 text-foreground">
            {restaurant.cuisine}
          </Badge>
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-white shadow-lg">
            {restaurant.name}
          </h1>
          <p className="mt-2 text-lg text-white/90 max-w-2xl shadow-md">{restaurant.description}</p>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-headline font-semibold mb-6 text-center">
          Our Menu
        </h2>
        {menu.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menu.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">Menu coming soon!</p>
        )}
      </section>
    </div>
  );
}
