"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { RecommendationCard } from "@/components/recommendation-card"
import type { Recommendation } from "@/lib/ai/types"

interface RecommendationHistoryProps {
  previousRecommendations: Recommendation[]
  onViewItinerary: (rec: Recommendation) => void
}

/**
 * Collapsible accordion that stores all recommendations the user has previously
 * generated this session. Results can still have itineraries built from here.
 */
export function RecommendationHistory({
  previousRecommendations,
  onViewItinerary,
}: RecommendationHistoryProps) {
  if (previousRecommendations.length === 0) return null

  return (
    <Accordion
      type="single"
      collapsible
      className="w-full mt-12 bg-card border rounded-lg overflow-hidden shadow-sm"
    >
      <AccordionItem value="history" className="border-none">
        <AccordionTrigger className="px-6 py-4 hover:bg-muted/50 transition-colors">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-lg">Previously Viewed Recommendations</span>
            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">
              {previousRecommendations.length}
            </span>
          </div>
        </AccordionTrigger>

        <AccordionContent className="px-6 pb-6 pt-2 bg-muted/20">
          <p className="text-sm text-muted-foreground mb-4">
            These were generated earlier this session. You can still build itineraries for any of them.
          </p>
          <div className="space-y-4">
            {previousRecommendations.map((rec, index) => (
              <RecommendationCard
                key={`history-${rec.destination}-${index}`}
                recommendation={rec}
                index={index}
                onViewItinerary={onViewItinerary}
              />
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
