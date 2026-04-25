"use client"

// Holiday Recommender Form Component
import * as React from "react"
import { format, differenceInDays } from "date-fns"
import { CalendarIcon, Plane, Palmtree, Mountain, Camera, Utensils, Building2, Tent, Sparkles, Loader2 } from "lucide-react"
import type { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RecommendationCard } from "@/components/recommendation-card"
import type { Recommendation } from "@/lib/ai/types"

const travelInterests = [
  { id: "beach", label: "Beach & Relaxation", icon: Palmtree },
  { id: "adventure", label: "Adventure & Sports", icon: Tent },
  { id: "cultural", label: "Cultural & Heritage", icon: Camera },
  { id: "wildlife", label: "Wildlife & Nature", icon: Plane },
  { id: "food", label: "Food & Wine", icon: Utensils },
  { id: "city", label: "City & Shopping", icon: Building2 },
  { id: "mountain", label: "Mountain & Hiking", icon: Mountain },
  { id: "luxury", label: "Luxury & Spa", icon: Sparkles },
]

export function HolidayRecommenderForm() {
  const [name, setName] = React.useState("")
  const [selectedInterests, setSelectedInterests] = React.useState<string[]>([])
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>()
  const [recommendations, setRecommendations] = React.useState<Recommendation[]>([])
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  // Calculate vacation days from date range
  const vacationDays = React.useMemo(() => {
    if (dateRange?.from && dateRange?.to) {
      return differenceInDays(dateRange.to, dateRange.from) + 1
    }
    return null
  }, [dateRange])

  const handleInterestToggle = (interestId: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interestId)
        ? prev.filter((id) => id !== interestId)
        : [...prev, interestId]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setRecommendations([])

    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          interests: selectedInterests,
          startDate: dateRange?.from ? format(dateRange.from, "yyyy-MM-dd") : null,
          endDate: dateRange?.to ? format(dateRange.to, "yyyy-MM-dd") : null,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to get recommendations")
      }

      const data = await response.json()
      setRecommendations(data.recommendations)
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Your Travel Details</CardTitle>
            <CardDescription>
              Share your preferences to get personalized recommendations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Name Input */}
            <div className="space-y-2">
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Travel Interests */}
            <div className="space-y-3">
              <Label>Travel Interests</Label>
              <div className="grid grid-cols-2 gap-3">
                {travelInterests.map((interest) => {
                  const Icon = interest.icon
                  const isSelected = selectedInterests.includes(interest.id)
                  return (
                    <button
                      type="button"
                      key={interest.id}
                      onClick={() => handleInterestToggle(interest.id)}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all text-left",
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <div
                        className={cn(
                          "size-4 shrink-0 rounded-[4px] border shadow-xs flex items-center justify-center",
                          isSelected
                            ? "bg-primary border-primary text-primary-foreground"
                            : "border-input"
                        )}
                      >
                        {isSelected && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="size-3"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                      </div>
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span className="font-normal flex-1">
                        {interest.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Date Range Picker */}
            <div className="space-y-2">
              <Label>Holiday Dates</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !dateRange && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateRange?.from ? (
                      dateRange.to ? (
                        <>
                          {format(dateRange.from, "LLL dd, y")} -{" "}
                          {format(dateRange.to, "LLL dd, y")}
                        </>
                      ) : (
                        format(dateRange.from, "LLL dd, y")
                      )
                    ) : (
                      <span>Pick your travel dates</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    defaultMonth={dateRange?.from}
                    selected={dateRange}
                    onSelect={setDateRange}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>
              {vacationDays && (
                <p className="text-sm text-muted-foreground">
                  {vacationDays} {vacationDays === 1 ? "day" : "days"} of vacation
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Finding Perfect Destinations...
            </>
          ) : (
            <>
              <Plane className="mr-2 h-4 w-4" />
              Get Recommendations
            </>
          )}
        </Button>
      </form>

      {/* Error State */}
      {error && (
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <p className="text-destructive text-center">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight">
              {name ? `${name}, here are your` : "Your"} Perfect Destinations
            </h2>
            <p className="text-muted-foreground mt-1">
              Based on your preferences, we recommend these amazing places
            </p>
          </div>
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <RecommendationCard key={index} recommendation={rec} index={index} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
