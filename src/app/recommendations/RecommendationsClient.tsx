"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getRecommendations, type Recommendation } from "./actions";
import { Loader2, Lightbulb } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function RecommendationsClient() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getRecommendations();
      setRecommendations(result);
    } catch (e) {
      setError("Sorry, we couldn't generate recommendations at this time. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Ready for a suggestion?</CardTitle>
          <CardDescription>
            Click the button below to generate restaurant recommendations tailored just for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={handleGetRecommendations}
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate My Recommendations"
            )}
          </Button>
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {recommendations.length > 0 && (
        <div className="space-y-4">
            <h2 className="text-2xl font-headline text-center">Here's what we found for you:</h2>
            {recommendations.map((rec, index) => (
                <Card key={index} className="bg-primary/5">
                    <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                        <div className="bg-primary/10 p-2 rounded-full">
                           <Lightbulb className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                            <CardTitle className="font-headline text-xl">{rec.name}</CardTitle>
                            <CardDescription className="text-foreground/80 pt-1">{rec.reason}</CardDescription>
                        </div>
                    </CardHeader>
                </Card>
            ))}
        </div>
      )}
    </div>
  );
}
