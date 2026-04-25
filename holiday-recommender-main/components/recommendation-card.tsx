import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, DollarSign, Star, CheckCircle2 } from "lucide-react"
import type { Recommendation } from "@/lib/ai/types"

interface RecommendationCardProps {
  recommendation: Recommendation
  index: number
  onViewItinerary?: (recommendation: Recommendation) => void
}

export function RecommendationCard({ recommendation, index, onViewItinerary }: RecommendationCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                {index + 1}
              </span>
              {recommendation.destination}
            </CardTitle>
            <CardDescription className="flex items-center gap-1 mt-1">
              <MapPin className="h-3 w-3" />
              {recommendation.country}
            </CardDescription>
          </div>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-current" />
            {recommendation.matchScore}% Match
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {recommendation.description}
        </p>

        <div className="space-y-2">
          <h4 className="text-sm font-medium">Highlights</h4>
          <ul className="space-y-1">
            {recommendation.highlights.map((highlight, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-4 pt-4 border-t text-sm items-center justify-between">
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{recommendation.bestTimeToVisit}</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span>{recommendation.estimatedBudget}</span>
            </div>
          </div>
          {onViewItinerary && (
            <button
              type="button"
              className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:bg-primary/90 transition-colors shadow-sm"
              onClick={() => onViewItinerary(recommendation)}
            >
              Build Itinerary
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
