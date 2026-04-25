"use client"

import * as React from "react"
import { format } from "date-fns"
import type { DateRange } from "react-day-picker"

import type { Recommendation, Itinerary } from "@/lib/ai/types"

// ─── Helpers ─────────────────────────────────────────────────────────────────

function toNumberOrNull(value: string): number | null {
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null
}

// ─── Recommendations Hook ──────────────────────────────────────────────────

interface UseRecommendationsOptions {
  name: string
  selectedInterests: string[]
  selectedDestinations: string[]
  dateRange: DateRange | undefined
  travelers: string
  origin: string
  region: string
  travelType: string
  budgetMin: string
  budgetMax: string
  flightClass: string
  currency: string
  vacationDays: number | null
}

interface UseRecommendationsReturn {
  recommendations: Recommendation[]
  previousRecommendations: Recommendation[]
  isLoading: boolean
  error: string | null
  fetchRecommendations: (isReroll?: boolean) => Promise<void>
}

/**
 * Manages recommendation state including fetch, reroll, and session history.
 * On reroll, current results are pushed to history and excluded from the next LLM call.
 */
export function useRecommendations(opts: UseRecommendationsOptions): UseRecommendationsReturn {
  const [recommendations, setRecommendations] = React.useState<Recommendation[]>([])
  const [previousRecommendations, setPreviousRecommendations] = React.useState<Recommendation[]>([])
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  // Hold latest values in a ref so fetchRecommendations closure doesn't go stale
  const optsRef = React.useRef(opts)
  optsRef.current = opts

  // Hold latest slice data in refs too (needed inside the async function)
  const recommendationsRef = React.useRef(recommendations)
  recommendationsRef.current = recommendations

  const previousRef = React.useRef(previousRecommendations)
  previousRef.current = previousRecommendations

  const fetchRecommendations = React.useCallback(async (isReroll = false) => {
    const o = optsRef.current

    setIsLoading(true)
    setError(null)

    if (isReroll) {
      setPreviousRecommendations((prev) => [...prev, ...recommendationsRef.current])
    } else {
      setPreviousRecommendations([])
    }

    const excluded = isReroll
      ? [...recommendationsRef.current, ...previousRef.current].map((r) => r.destination)
      : []

    setRecommendations([])

    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: o.name,
          interests: o.selectedInterests,
          preferredDestinations: o.selectedDestinations,
          startDate: o.dateRange?.from ? format(o.dateRange.from, "yyyy-MM-dd") : null,
          endDate: o.dateRange?.to ? format(o.dateRange.to, "yyyy-MM-dd") : null,
          checkIn: o.dateRange?.from ? format(o.dateRange.from, "yyyy-MM-dd") : null,
          checkOut: o.dateRange?.to ? format(o.dateRange.to, "yyyy-MM-dd") : null,
          travelers: toNumberOrNull(o.travelers),
          origin: o.origin.trim() || null,
          region: o.region.trim() || null,
          travelType: o.travelType || null,
          budgetMin: toNumberOrNull(o.budgetMin),
          budgetMax: toNumberOrNull(o.budgetMax),
          flightClass: o.flightClass || "economy",
          currency: o.currency || "USD",
          excludedDestinations: excluded,
        }),
      })

      if (!response.ok) throw new Error("Failed to get recommendations")

      const data = await response.json()
      setRecommendations(data.recommendations)
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }, []) // stable — reads from refs

  return { recommendations, previousRecommendations, isLoading, error, fetchRecommendations }
}

// ─── Itinerary Hook ────────────────────────────────────────────────────────

interface UseItineraryOptions {
  dateRange: DateRange | undefined
  selectedInterests: string[]
  vacationDays: number | null
}

interface UseItineraryReturn {
  activeDestination: Recommendation | null
  itinerary: Itinerary | null
  isLoading: boolean
  error: string | null
  openItinerary: (recommendation: Recommendation) => Promise<void>
  closeItinerary: () => void
}

/**
 * Manages the itinerary slide-out panel.
 * Results are cached by destination name so reopening is instant.
 */
export function useItinerary(opts: UseItineraryOptions): UseItineraryReturn {
  const [activeDestination, setActiveDestination] = React.useState<Recommendation | null>(null)
  const [itinerary, setItinerary] = React.useState<Itinerary | null>(null)
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [cache, setCache] = React.useState<Record<string, Itinerary>>({})

  const optsRef = React.useRef(opts)
  optsRef.current = opts

  const openItinerary = React.useCallback(async (recommendation: Recommendation) => {
    const o = optsRef.current

    setActiveDestination(recommendation)
    setError(null)

    // Show cached version immediately if available
    if (cache[recommendation.destination]) {
      setItinerary(cache[recommendation.destination])
      return
    }

    setItinerary(null)
    setIsLoading(true)

    try {
      const response = await fetch("/api/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: recommendation.destination,
          startDate: o.dateRange?.from ? format(o.dateRange.from, "yyyy-MM-dd") : null,
          endDate: o.dateRange?.to ? format(o.dateRange.to, "yyyy-MM-dd") : null,
          interests: o.selectedInterests,
          days: o.vacationDays || 3,
        }),
      })

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}))
        throw new Error(errData.error || "Failed to get itinerary from API")
      }

      const data = await response.json()
      setCache((prev) => ({ ...prev, [recommendation.destination]: data }))
      setItinerary(data)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to build itinerary. Please try again."
      console.error("useItinerary:", msg)
      setError(msg)
    } finally {
      setIsLoading(false)
    }
  }, [cache]) // cache is a dep so the closure always checks latest cache

  const closeItinerary = React.useCallback(() => {
    setActiveDestination(null)
  }, [])

  return { activeDestination, itinerary, isLoading, error, openItinerary, closeItinerary }
}
