import { z } from "zod"

export const recommendationSchema = z.object({
  recommendations: z.array(
    z.object({
      destination: z.string().describe("Name of the destination"),
      country: z.string().describe("Country where the destination is located"),
      description: z.string().describe("Brief description of why this destination is recommended"),
      highlights: z.array(z.string()).describe("Top 3-4 things to do or see"),
      bestTimeToVisit: z.string().describe("Best time of year to visit"),
      estimatedBudget: z.string().describe("Budget estimate per person (e.g., '$1500-2500')"),
      matchScore: z.number().min(1).max(100).describe("How well this matches user preferences (1-100)"),
    })
  ).describe("List of 5 recommended holiday destinations"),
})

export type Recommendation = z.infer<typeof recommendationSchema>["recommendations"][number]

export const itinerarySchema = z.object({
  destination: z.string().describe("Name of destination"),
  weatherSummary: z.string().describe("Brief high-level summary of the expected weather during the trip based on travel dates. DO NOT include packing tips."),
  itinerary: z.array(
    z.object({
      day: z.number().describe("Day number, e.g. 1"),
      date: z.string().describe("YYYY-MM-DD or Day X"),
      morning: z.object({
        activity: z.string().describe("Name of place/activity"),
        description: z.string().describe("Why do this and what to expect"),
      }),
      afternoon: z.object({
        activity: z.string().describe("Name of place/activity"),
        description: z.string().describe("Why do this and what to expect"),
      }),
      evening: z.object({
        activity: z.string().describe("Name of place/activity"),
        description: z.string().describe("Why do this and what to expect"),
      }),
    })
  ).describe("Day by day breakdown of the itinerary"),
})

export type Itinerary = z.infer<typeof itinerarySchema>

export interface RecommendationPreference {
  interests: string[]
  preferredDestinations: string[]
  origin: string | null
  region: string | null
  travelType: string | null
  travelers: number | null
  budgetMin: number | null
  budgetMax: number | null
  currency: string | null
  flightClass: string | null
  startDate: string | null
  endDate: string | null
  vacationDays: number | null
  excludedDestinations?: string[]
}

export interface ItineraryRequest {
  destination: string
  startDate: string | null
  endDate: string | null
  interests: string[]
  days: number
}

export interface AIProvider {
  /**
   * Generates a structural list of holiday recommendations based on preferences.
   */
  generateRecommendations(preferences: RecommendationPreference): Promise<Recommendation[]>
  
  /**
   * Generates a day-by-day curated itinerary for a selected destination.
   */
  generateItinerary(request: ItineraryRequest): Promise<Itinerary>
}
