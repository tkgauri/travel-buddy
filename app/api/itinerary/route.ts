import { getAIProvider } from "@/lib/ai/factory"
import { ItineraryRequest } from "@/lib/ai/types"

export async function POST(req: Request) {
  try {
    const body = await req.json()

    // Validate inputs lightly
    if (!body.destination) {
      return Response.json(
        { error: "Destination is required to build an itinerary." },
        { status: 400 }
      )
    }

    const request: ItineraryRequest = {
      destination: body.destination,
      startDate: body.startDate || null,
      endDate: body.endDate || null,
      interests: Array.isArray(body.interests) ? body.interests : [],
      days: Number(body.days) || 3, // Default to 3 days if not provided
    }

    // Call the AI Provider
    const provider = getAIProvider("google")
    const itinerary = await provider.generateItinerary(request)

    return Response.json(itinerary)
  } catch (error) {
    console.error("Failed to build itinerary:", error)
    return Response.json(
      { error: "Failed to generate itinerary. Please try again." },
      { status: 500 }
    )
  }
}
