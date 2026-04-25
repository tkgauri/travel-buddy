import { MapPin, CloudSun, Clock } from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { Itinerary } from "@/lib/ai/types"

// ─── Types ────────────────────────────────────────────────────────────────────

interface ItinerarySheetProps {
  isOpen: boolean
  onClose: () => void
  itinerary: Itinerary | null
  isLoading: boolean
  error?: string | null
  destinationName: string
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center h-64 space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      <p className="text-muted-foreground animate-pulse">Generating your perfect trip…</p>
    </div>
  )
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-destructive space-y-2 p-6 text-center border rounded-lg bg-destructive/10">
      <span className="font-semibold">Oops! Something went wrong.</span>
      <span className="text-sm">{message}</span>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-muted-foreground p-6 text-center border rounded-lg bg-muted/20">
      <span className="font-semibold">Could not build an itinerary.</span>
      <span className="text-sm mt-1">Please close and try again. If the issue persists, wait a moment.</span>
    </div>
  )
}

interface TimeBlockProps {
  label: string
  activity: string
  description: string
}

function TimeBlock({ label, activity, description }: TimeBlockProps) {
  return (
    <div className="bg-card border rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-2 text-primary font-medium text-sm mb-1">
        <Clock className="w-3.5 h-3.5" />
        {label}
      </div>
      <h5 className="font-semibold mb-1 text-sm">{activity}</h5>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

/**
 * Slide-out sheet that renders a day-by-day itinerary for the selected destination.
 * Displays weather summary, and morning/afternoon/evening activity blocks per day.
 */
export function ItinerarySheet({
  isOpen,
  onClose,
  itinerary,
  isLoading,
  error,
  destinationName,
}: ItinerarySheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl overflow-hidden flex flex-col p-0">

        <SheetHeader className="p-6 pb-2 border-b">
          <SheetTitle className="text-2xl flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Itinerary for {destinationName || "Your Destination"}
          </SheetTitle>
          <SheetDescription>
            {isLoading
              ? "Curating a day-by-day plan based on your preferences. This may take a moment…"
              : "Your personalised, day-by-day travel plan."}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 min-h-0">
          <ScrollArea className="h-full w-full p-6">

            {isLoading ? (
              <LoadingState />
            ) : itinerary ? (
              <div className="space-y-8 pb-12">

                {/* Weather banner */}
                <div className="bg-primary/5 p-4 rounded-lg flex gap-3 items-start border border-primary/20">
                  <CloudSun className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm mb-1">Weather Forecast &amp; Strategy</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{itinerary.weatherSummary}</p>
                  </div>
                </div>

                {/* Day timeline */}
                <div className="space-y-6">
                  {itinerary.itinerary.map((day, index) => (
                    <div key={index} className="relative pl-6 border-l-2 border-primary/20 space-y-4 pb-4">
                      <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-primary ring-4 ring-background" />
                      <div className="flex items-center gap-2 font-semibold">
                        <span className="text-lg">Day {day.day}</span>
                        <span className="text-muted-foreground font-normal text-sm">— {day.date}</span>
                      </div>

                      <div className="grid gap-3">
                        <TimeBlock label="Morning"   activity={day.morning.activity}   description={day.morning.description}   />
                        <TimeBlock label="Afternoon" activity={day.afternoon.activity} description={day.afternoon.description} />
                        <TimeBlock label="Evening"   activity={day.evening.activity}   description={day.evening.description}   />
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ) : error ? (
              <ErrorState message={error} />
            ) : (
              <EmptyState />
            )}

          </ScrollArea>
        </div>
      </SheetContent>
    </Sheet>
  )
}
