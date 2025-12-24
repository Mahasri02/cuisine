"use server";

import { personalizedRestaurantRecommendations } from "@/ai/flows/personalized-restaurant-recommendations";
import { mockUserContext } from "@/lib/data";

export interface Recommendation {
    name: string;
    reason: string;
}

export async function getRecommendations(): Promise<Recommendation[]> {
    try {
        const result = await personalizedRestaurantRecommendations(mockUserContext);
        
        // The AI returns a single string. We need to parse it.
        // Expecting format: "Restaurant Name: Reason for recommendation."
        const recommendationsList = result.recommendations
            .split('\n')
            .filter(line => line.includes(':'))
            .map(line => {
                const parts = line.split(':');
                const name = parts[0].replace(/^-/, '').trim();
                const reason = parts.slice(1).join(':').trim();
                return { name, reason };
            });

        if (recommendationsList.length === 0 && result.recommendations) {
            // Fallback for plain text response
            return [{name: "General Recommendation", reason: result.recommendations}];
        }

        return recommendationsList;
    } catch (error) {
        console.error("Error getting recommendations:", error);
        throw new Error("Failed to generate recommendations.");
    }
}
