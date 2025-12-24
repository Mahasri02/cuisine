import { RecommendationsClient } from "./RecommendationsClient";

export default function RecommendationsPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-foreground">
          Personalized Recommendations
        </h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Let our AI chef recommend your next meal based on your tastes, ratings, and what's currently trending.
        </p>
      </div>
      <RecommendationsClient />
    </div>
  );
}
