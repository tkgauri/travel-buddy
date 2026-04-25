import { getAIProvider } from "@/lib/ai/factory"
import { RecommendationPreference, Recommendation } from "@/lib/ai/types"

// Fallback recommendations database based on interests
const destinationDatabase: Record<string, Recommendation[]> = {
  beach: [
    { destination: "Maldives", country: "Maldives", description: "Crystal clear waters and overwater bungalows for ultimate beach relaxation", highlights: ["Snorkeling with manta rays", "Private beach villas", "Sunset dolphin cruises", "Spa treatments"], bestTimeToVisit: "November to April", estimatedBudget: "$3000-6000", matchScore: 95 },
    { destination: "Bali", country: "Indonesia", description: "Tropical paradise with stunning beaches and rich culture", highlights: ["Uluwatu Temple", "Seminyak Beach clubs", "Rice terrace walks", "Traditional spa rituals"], bestTimeToVisit: "April to October", estimatedBudget: "$1500-3000", matchScore: 90 },
    { destination: "Santorini", country: "Greece", description: "Iconic white-washed buildings overlooking azure Aegean waters", highlights: ["Oia sunset views", "Black sand beaches", "Wine tasting", "Caldera boat tours"], bestTimeToVisit: "April to November", estimatedBudget: "$2000-4000", matchScore: 88 },
  ],
  adventure: [
    { destination: "Queenstown", country: "New Zealand", description: "The adventure capital of the world with thrilling activities", highlights: ["Bungee jumping", "Skydiving", "Jet boating", "Hiking trails"], bestTimeToVisit: "December to February", estimatedBudget: "$2500-4500", matchScore: 96 },
    { destination: "Costa Rica", country: "Costa Rica", description: "Rainforests, volcanoes, and incredible biodiversity for adventure seekers", highlights: ["Zip-lining", "White water rafting", "Volcano hiking", "Surfing"], bestTimeToVisit: "December to April", estimatedBudget: "$1800-3500", matchScore: 92 },
    { destination: "Patagonia", country: "Argentina/Chile", description: "Dramatic landscapes perfect for trekking and outdoor adventures", highlights: ["Torres del Paine trek", "Glacier hiking", "Wildlife spotting", "Kayaking"], bestTimeToVisit: "October to March", estimatedBudget: "$2500-5000", matchScore: 89 },
  ],
  cultural: [
    { destination: "Kyoto", country: "Japan", description: "Ancient temples, traditional gardens, and rich Japanese heritage", highlights: ["Fushimi Inari Shrine", "Geisha district", "Tea ceremonies", "Bamboo groves"], bestTimeToVisit: "March to May or October to November", estimatedBudget: "$2000-4000", matchScore: 97 },
    { destination: "Rome", country: "Italy", description: "Eternal city with millennia of history and art", highlights: ["Colosseum", "Vatican Museums", "Trevi Fountain", "Roman cuisine"], bestTimeToVisit: "April to June or September to October", estimatedBudget: "$1800-3500", matchScore: 94 },
    { destination: "Marrakech", country: "Morocco", description: "Vibrant medinas, stunning architecture, and rich traditions", highlights: ["Jemaa el-Fnaa square", "Majorelle Garden", "Riad stays", "Hammam experience"], bestTimeToVisit: "March to May or September to November", estimatedBudget: "$1200-2500", matchScore: 91 },
  ],
  wildlife: [
    { destination: "Serengeti", country: "Tanzania", description: "Witness the great migration and Africa's incredible wildlife", highlights: ["Safari game drives", "Great Migration", "Big Five sightings", "Hot air balloon rides"], bestTimeToVisit: "June to October", estimatedBudget: "$4000-8000", matchScore: 98 },
    { destination: "Galapagos Islands", country: "Ecuador", description: "Unique wildlife found nowhere else on Earth", highlights: ["Giant tortoises", "Blue-footed boobies", "Snorkeling with sea lions", "Island hopping"], bestTimeToVisit: "June to December", estimatedBudget: "$3500-6000", matchScore: 95 },
    { destination: "Borneo", country: "Malaysia", description: "Rainforest adventures with orangutans and diverse wildlife", highlights: ["Orangutan sanctuaries", "Kinabalu National Park", "River safaris", "Proboscis monkeys"], bestTimeToVisit: "March to October", estimatedBudget: "$2000-4000", matchScore: 90 },
  ],
  food: [
    { destination: "Tokyo", country: "Japan", description: "World's best food scene from street food to Michelin stars", highlights: ["Tsukiji fish market", "Ramen tours", "Sushi omakase", "Izakaya hopping"], bestTimeToVisit: "March to May or September to November", estimatedBudget: "$2500-5000", matchScore: 97 },
    { destination: "Barcelona", country: "Spain", description: "Tapas, seafood, and vibrant culinary culture", highlights: ["La Boqueria market", "Tapas tours", "Paella cooking class", "Cava tasting"], bestTimeToVisit: "May to June or September to October", estimatedBudget: "$1800-3500", matchScore: 93 },
    { destination: "Lyon", country: "France", description: "Gastronomic capital of France with legendary cuisine", highlights: ["Bouchon restaurants", "Les Halles market", "Wine regions nearby", "Cheese tastings"], bestTimeToVisit: "April to October", estimatedBudget: "$2000-4000", matchScore: 91 },
  ],
  city: [
    { destination: "New York City", country: "United States", description: "The city that never sleeps with endless entertainment and shopping", highlights: ["Broadway shows", "Fifth Avenue shopping", "Central Park", "World-class museums"], bestTimeToVisit: "April to June or September to November", estimatedBudget: "$2500-5000", matchScore: 94 },
    { destination: "Dubai", country: "United Arab Emirates", description: "Ultra-modern city with luxury shopping and stunning architecture", highlights: ["Burj Khalifa", "Dubai Mall", "Desert safari", "Palm Jumeirah"], bestTimeToVisit: "November to March", estimatedBudget: "$2000-5000", matchScore: 92 },
    { destination: "Singapore", country: "Singapore", description: "Clean, modern city-state with incredible food and attractions", highlights: ["Marina Bay Sands", "Gardens by the Bay", "Hawker centers", "Sentosa Island"], bestTimeToVisit: "February to April", estimatedBudget: "$2000-4000", matchScore: 90 },
  ],
  mountain: [
    { destination: "Swiss Alps", country: "Switzerland", description: "Majestic peaks, scenic trains, and world-class hiking", highlights: ["Matterhorn views", "Jungfrau Railway", "Alpine hiking", "Charming villages"], bestTimeToVisit: "June to September for hiking, December to March for skiing", estimatedBudget: "$3000-6000", matchScore: 96 },
    { destination: "Banff", country: "Canada", description: "Stunning Rocky Mountain scenery with pristine wilderness", highlights: ["Lake Louise", "Moraine Lake", "Gondola rides", "Wildlife spotting"], bestTimeToVisit: "June to August", estimatedBudget: "$2000-4000", matchScore: 93 },
    { destination: "Nepal", country: "Nepal", description: "Home to Everest and incredible Himalayan trekking", highlights: ["Everest Base Camp trek", "Annapurna Circuit", "Kathmandu temples", "Mountain flights"], bestTimeToVisit: "October to November or March to May", estimatedBudget: "$1500-3500", matchScore: 91 },
  ],
  luxury: [
    { destination: "Monaco", country: "Monaco", description: "Ultimate luxury destination on the French Riviera", highlights: ["Monte Carlo Casino", "Yacht watching", "Michelin dining", "Grand Prix circuit"], bestTimeToVisit: "May to September", estimatedBudget: "$5000-15000", matchScore: 95 },
    { destination: "Seychelles", country: "Seychelles", description: "Exclusive island paradise with world-class resorts", highlights: ["Private beach resorts", "Giant tortoises", "Pristine beaches", "Spa retreats"], bestTimeToVisit: "April to May or October to November", estimatedBudget: "$4000-10000", matchScore: 94 },
    { destination: "Amalfi Coast", country: "Italy", description: "Glamorous Italian coastline with stunning views and luxury hotels", highlights: ["Positano views", "Limoncello tasting", "Boat tours", "Cliffside dining"], bestTimeToVisit: "May to October", estimatedBudget: "$3000-7000", matchScore: 92 },
  ],
}

// General fallback destinations
const generalDestinations: Recommendation[] = [
  { destination: "Paris", country: "France", description: "The City of Light offers romance, art, cuisine, and iconic landmarks", highlights: ["Eiffel Tower", "Louvre Museum", "Seine River cruise", "French pastries"], bestTimeToVisit: "April to June or September to November", estimatedBudget: "$2000-4000", matchScore: 88 },
  { destination: "London", country: "United Kingdom", description: "Historic capital with world-class museums, theater, and diverse culture", highlights: ["Tower of London", "West End shows", "British Museum", "Afternoon tea"], bestTimeToVisit: "May to September", estimatedBudget: "$2000-4500", matchScore: 85 },
  { destination: "Amsterdam", country: "Netherlands", description: "Charming canals, world-class art, and vibrant culture", highlights: ["Van Gogh Museum", "Canal cruises", "Anne Frank House", "Cycling tours"], bestTimeToVisit: "April to May", estimatedBudget: "$1500-3000", matchScore: 84 },
  { destination: "Sydney", country: "Australia", description: "Harbor city with beautiful beaches and laid-back lifestyle", highlights: ["Sydney Opera House", "Bondi Beach", "Harbor Bridge climb", "Wildlife parks"], bestTimeToVisit: "September to November or March to May", estimatedBudget: "$2500-5000", matchScore: 83 },
  { destination: "Prague", country: "Czech Republic", description: "Fairytale architecture and rich history at great value", highlights: ["Charles Bridge", "Prague Castle", "Old Town Square", "Beer culture"], bestTimeToVisit: "April to May or September to October", estimatedBudget: "$1000-2000", matchScore: 82 },
]

function getRecommendations(
  interests: string[],
  vacationDays: number,
  preferredDestinations: string[] = []
): Recommendation[] {
  const recommendations: Recommendation[] = []
  const usedDestinations = new Set<string>()
  const normalizedPreferred = new Set(
    preferredDestinations.map((destination) => destination.toLowerCase())
  )
  const allDestinations = [
    ...Object.values(destinationDatabase).flat(),
    ...generalDestinations,
  ]

  // Filter destinations based on vacation days
  const filterByDays = (rec: Recommendation): boolean => {
    if (vacationDays <= 4) {
      // Short trips - prefer closer/easier destinations
      return !["Serengeti", "Galapagos Islands", "Patagonia", "Nepal", "Borneo"].includes(rec.destination)
    }
    return true
  }

  // Prioritize preferred destinations if they exist in the fallback catalog
  for (const rec of allDestinations) {
    const destinationName = rec.destination.toLowerCase()
    const countryName = rec.country.toLowerCase()
    const isPreferred = Array.from(normalizedPreferred).some(
      (preferred) =>
        destinationName.includes(preferred) || preferred.includes(destinationName) ||
        countryName.includes(preferred) || preferred.includes(countryName)
    )

    if (isPreferred && !usedDestinations.has(rec.destination) && filterByDays(rec)) {
      recommendations.push({
        ...rec,
        matchScore: Math.min(100, rec.matchScore + 5),
      })
      usedDestinations.add(rec.destination)
    }
  }

  // Get recommendations from selected interests
  for (const interest of interests) {
    const interestRecs = destinationDatabase[interest] || []
    for (const rec of interestRecs) {
      if (!usedDestinations.has(rec.destination) && filterByDays(rec)) {
        // Adjust score based on vacation days match
        const adjustedRec = { ...rec }
        if (vacationDays >= 7 && vacationDays <= 14) {
          adjustedRec.matchScore = Math.min(100, rec.matchScore + 3)
        }
        recommendations.push(adjustedRec)
        usedDestinations.add(rec.destination)
      }
    }
  }

  // If we don't have enough, add general destinations
  if (recommendations.length < 5) {
    for (const rec of generalDestinations) {
      if (!usedDestinations.has(rec.destination) && filterByDays(rec)) {
        recommendations.push(rec)
        usedDestinations.add(rec.destination)
        if (recommendations.length >= 5) break
      }
    }
  }

  // Sort by match score and return top 5
  return recommendations
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5)
}

export async function POST(req: Request) {
  const body = await req.json()
  
  // Extract and normalize all preferences
  const interests = Array.isArray(body.interests) && body.interests.length
    ? body.interests
    : (body.travelType ? [body.travelType] : [])
  const preferredDestinations = Array.isArray(body.preferredDestinations) && body.preferredDestinations.length
    ? body.preferredDestinations
    : (body.region ? [body.region] : [])
  const startDate = body.startDate || body.checkIn || null
  const endDate = body.endDate || body.checkOut || null

  // Calculate vacation days from date range if provided
  let days: number | null = body.vacationDays || null
  if (!days && startDate && endDate) {
    const start = new Date(startDate)
    const end = new Date(endDate)
    days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
  }

  const preferences: RecommendationPreference = {
    interests,
    preferredDestinations,
    origin: body.origin || null,
    region: body.region || null,
    travelType: body.travelType || null,
    travelers: body.travelers ? Number(body.travelers) : null,
    budgetMin: body.budgetMin ? Number(body.budgetMin) : null,
    budgetMax: body.budgetMax ? Number(body.budgetMax) : null,
    currency: body.currency || null,
    flightClass: body.flightClass || null,
    startDate,
    endDate,
    vacationDays: days,
    excludedDestinations: Array.isArray(body.excludedDestinations) ? body.excludedDestinations : []
  }

  try {
    // Dynamically get the active AI Provider (defaults to Google AI Studio)
    const aiProvider = getAIProvider("google")
    const recommendations = await aiProvider.generateRecommendations(preferences)
    
    return Response.json({ recommendations })
  } catch (error) {
    console.error("AI Generation failed, using curated fallback:", error)
    
    // Fallback to curated recommendations
    const recommendations = getRecommendations(
      preferences.interests,
      preferences.vacationDays || 7,
      preferences.preferredDestinations
    )
    return Response.json({ recommendations })
  }
}
