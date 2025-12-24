import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getImageById, type MenuItem } from "@/lib/data";
import { PlusCircle } from "lucide-react";

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const image = getImageById(item.imageId);

  return (
    <Card className="flex flex-col overflow-hidden">
      {image && (
        <div className="relative aspect-video w-full">
          <Image
            src={image.imageUrl}
            alt={image.description}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      <div className="p-4 flex flex-col flex-grow">
        <CardTitle className="font-headline text-xl mb-1">{item.name}</CardTitle>
        <CardDescription className="text-sm flex-grow mb-2">{item.description}</CardDescription>
        <div className="flex justify-between items-center mt-auto">
          <p className="text-lg font-semibold text-primary">
            ${item.price.toFixed(2)}
          </p>
          <Button size="sm" asChild>
            <Link href="/order/confirmation">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add to Order
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
