import { google } from "@ai-sdk/google"
import { generateObject } from "ai"
import { AIProvider, Recommendation, recommendationSchema, RecommendationPreference, itinerarySchema, Itinerary, ItineraryRequest } from "../types"

export class GoogleAIProvider implements AIProvider {
  async generateRecommendations(preferences: RecommendationPreference): Promise<Recommendation[]> {
    const interestLabels: Record<string, string> = {
      beach: "Beach & Relaxation",
      adventure: "Adventure & Sports",
      cultural: "Cultural & Heritage",
      wildlife: "Wildlife & Nature",
      food: "Food & Wine",
      city: "City & Shopping",
      mountain: "Mountain & Hiking",
      luxury: "Luxury & Spa",
    }

    const selectedInterestNames = preferences.interests
      .map((id: string) => interestLabels[id] || id)
      .join(", ")
    const selectedDestinationNames = preferences.preferredDestinations.join(", ")

    const prompt = `You are an expert travel agent. Based on the following preferences, recommend exactly 5 perfect holiday destinations. 

User Preferences:
Interests: ${selectedInterestNames || "General travel"}
Preferred destinations: ${selectedDestinationNames || "No specific destination selected"}
Origin: ${preferences.origin || "Flexible"}
Region: ${preferences.region || "Any"}
Travel type: ${preferences.travelType || "General"}
Travelers: ${preferences.travelers || "Not specified"}
Budget range: ${preferences.budgetMin || "N/A"} - ${preferences.budgetMax || "N/A"} ${preferences.currency || ""}
Flight class: ${preferences.flightClass || "economy"}
Available vacation days: ${preferences.vacationDays || "Flexible"}
${preferences.startDate && preferences.endDate ? `Travel dates: ${preferences.startDate} to ${preferences.endDate}` : "Travel dates: Flexible"}

Consider the following when making recommendations:
1. Match destinations to the traveler's core interests.
2. Ensure the trip duration fits within their available vacation days (including travel time).
3. Consider the travel dates for seasonal activities and weather.
4. Provide a mix of popular and unique destinations.
5. Provide realistic budget estimates in their preferred currency.
${preferences.excludedDestinations && preferences.excludedDestinations.length > 0 
  ? `\nCRITICAL RESTRICTION: DO NOT UNDER ANY CIRCUMSTANCES recommend the following destinations, as the user has already seen them or explicitly rejected them: ${preferences.excludedDestinations.join(", ")}` 
  : ""}

Return EXACTLY 5 high-quality recommendations formatting out as a curated JSON list.`

    try {
      const { object } = await generateObject({
        model: google("gemini-2.5-flash"), 
        schema: recommendationSchema,
        prompt,
      })
      
      return object.recommendations
    } catch (error) {
      console.error("Error generating recommendations via Google AI:", error)
      throw new Error("Failed to generate recommendations from Google AI Studio")
    }
  }

  async generateItinerary(request: ItineraryRequest): Promise<Itinerary> {
    const prompt = `You are a world-class travel concierge. Build a highly detailed, deeply curated day-by-day itinerary for a trip to ${request.destination}.

Trip Constraints:
- Destination: ${request.destination}
- Total Days: ${request.days}
- Travel Dates: ${request.startDate ? request.startDate + " to " + request.endDate : "Flexible / Unknown"}
- Traveler Interests: ${request.interests.join(", ") || "General Leisure and Sightseeing"}

Instructions for the Itinerary:
1. Predict or search your knowledge for the typical weather for this destination during the provided travel dates, and summarize it briefly at the top. Use this predicted weather to intelligently group indoor vs outdoor activities.
2. Route planning must be logical! Do not suggest visiting three locations that are geographically far apart on the same day. Sequence them logically.
3. For each day, provide a specific Morning, Afternoon, and Evening activity with compelling, concise descriptions of what to do and why it matches their interests.
4. If the user likes food, specify a famous local culinary experience for the evening. If they like adventure, inject thrilling excursions.
5. Provide exactly ${request.days} days in the itinerary array.

Return EXACTLY matching the requested JSON schema.`

    try {
      const { object } = await generateObject({
        model: google("gemini-2.5-flash"),
        schema: itinerarySchema,
        prompt,
      })
      
      return object
    } catch (error) {
      console.error("Error generating itinerary via Google AI:", error)
      throw new Error("Failed to generate itinerary from Google AI Studio")
    }
  }
}
