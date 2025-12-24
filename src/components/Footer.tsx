import { UtensilsCrossed } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="container py-6 flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="h-5 w-5 text-primary" />
          <span className="font-headline font-semibold">Cuisine Shuttle</span>
        </div>
        <p>&copy; {new Date().getFullYear()} Cuisine Shuttle. All rights reserved.</p>
      </div>
    </footer>
  );
}
