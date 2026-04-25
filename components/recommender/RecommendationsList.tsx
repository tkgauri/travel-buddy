"use client"

import { Loader2, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { RecommendationCard } from "@/components/recommendation-card"
import type { Recommendation } from "@/lib/ai/types"

interface RecommendationsListProps {
  recommendations: Recommendation[]
  isLoading: boolean
  onViewItinerary: (rec: Recommendation) => void
  onReroll: () => void
}

/**
 * Renders the active set of AI-generated recommendations, plus the
 * "Show Me Different Destinations" reroll trigger button below them.
 */
export function RecommendationsList({
  recommendations,
  isLoading,
  onViewItinerary,
  onReroll,
}: RecommendationsListProps) {
  if (recommendations.length === 0) return null

  return (
    <div className="space-y-4">
      {recommendations.map((rec, index) => (
        <RecommendationCard
          key={`${rec.destination}-${index}`}
          recommendation={rec}
          index={index}
          onViewItinerary={onViewItinerary}
        />
      ))}

      <Button
        type="button"
        variant="outline"
        size="lg"
        className="w-full mt-4 bg-muted/50"
        onClick={onReroll}
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating Alternatives…
          </>
        ) : (
          <>
            <Sparkles className="mr-2 h-4 w-4 text-primary" />
            Show Me Different Destinations
          </>
        )}
      </Button>
    </div>
  )
}
