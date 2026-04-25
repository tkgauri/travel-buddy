import { Palmtree, Tent, Camera, Plane, Utensils, Building2, Mountain, Sparkles } from "lucide-react"

/**
 * Ordered list of selectable travel interest categories.
 * Each entry maps a short ID to a display label and a Lucide icon component.
 */
export const TRAVEL_INTERESTS = [
  { id: "beach",     label: "Beach & Relaxation",  icon: Palmtree  },
  { id: "adventure", label: "Adventure & Sports",   icon: Tent      },
  { id: "cultural",  label: "Cultural & Heritage",  icon: Camera    },
  { id: "wildlife",  label: "Wildlife & Nature",    icon: Plane     },
  { id: "food",      label: "Food & Wine",          icon: Utensils  },
  { id: "city",      label: "City & Shopping",      icon: Building2 },
  { id: "mountain",  label: "Mountain & Hiking",    icon: Mountain  },
  { id: "luxury",    label: "Luxury & Spa",         icon: Sparkles  },
] as const

/**
 * Quick-select popular destination chips shown in the Destination Preferences section.
 */
export const POPULAR_DESTINATIONS = [
  "Bali",
  "Maldives",
  "Paris",
  "Tokyo",
  "Dubai",
  "Santorini",
  "Swiss Alps",
  "New York City",
] as const
