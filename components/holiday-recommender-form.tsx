"use client"

import * as React from "react"
import { format, differenceInDays } from "date-fns"
import { CalendarIcon, Plane, Loader2 } from "lucide-react"
import type { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { TRAVEL_INTERESTS, POPULAR_DESTINATIONS } from "@/lib/constants/travel"
import { useRecommendations, useItinerary } from "@/hooks/use-travel"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

import { RecommendationsList } from "@/components/recommender/RecommendationsList"
import { RecommendationHistory } from "@/components/recommender/RecommendationHistory"
import { ItinerarySheet } from "@/components/itinerary/ItinerarySheet"

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Root form component for the Holiday Recommender.
 * Owns only UI-level form state (inputs). All async logic lives in custom hooks.
 */
export function HolidayRecommenderForm() {
  // ── Form state ──────────────────────────────────────────────────────────────
  const [name, setName] = React.useState("")
  const [selectedInterests, setSelectedInterests] = React.useState<string[]>([])
  const [destinationInput, setDestinationInput] = React.useState("")
  const [selectedDestinations, setSelectedDestinations] = React.useState<string[]>([])
  const [travelers, setTravelers] = React.useState("2")
  const [origin, setOrigin] = React.useState("")
  const [region, setRegion] = React.useState("")
  const [travelType, setTravelType] = React.useState("cultural")
  const [budgetMin, setBudgetMin] = React.useState("1000")
  const [budgetMax, setBudgetMax] = React.useState("4000")
  const [flightClass, setFlightClass] = React.useState("economy")
  const [currency, setCurrency] = React.useState("USD")
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>()

  // ── Derived ─────────────────────────────────────────────────────────────────
  const vacationDays = React.useMemo(() => {
    if (dateRange?.from && dateRange?.to) {
      return differenceInDays(dateRange.to, dateRange.from) + 1
    }
    return null
  }, [dateRange])

  // ── Custom hooks ─────────────────────────────────────────────────────────────
  const { recommendations, previousRecommendations, isLoading, error, fetchRecommendations } =
    useRecommendations({
      name, selectedInterests, selectedDestinations, dateRange,
      travelers, origin, region, travelType, budgetMin, budgetMax,
      flightClass, currency, vacationDays,
    })

  const { activeDestination, itinerary, isLoading: isItineraryLoading, error: itineraryError, openItinerary, closeItinerary } =
    useItinerary({ dateRange, selectedInterests, vacationDays })

  // ── Event handlers ────────────────────────────────────────────────────────
  const handleInterestToggle = (id: string) =>
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )

  const handleDestinationToggle = (dest: string) =>
    setSelectedDestinations((prev) =>
      prev.includes(dest) ? prev.filter((x) => x !== dest) : [...prev, dest]
    )

  const handleAddDestination = () => {
    const dest = destinationInput.trim()
    if (!dest) return
    setSelectedDestinations((prev) => {
      const exists = prev.some((x) => x.toLowerCase() === dest.toLowerCase())
      return exists ? prev : [...prev, dest]
    })
    setDestinationInput("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await fetchRecommendations(false)
  }

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">

      {/* ── Search Form ── */}
      <form onSubmit={handleSubmit} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Your Travel Details</CardTitle>
            <CardDescription>
              Share your preferences to get personalized recommendations
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Name */}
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
                {TRAVEL_INTERESTS.map((interest) => {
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
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                            strokeLinejoin="round" className="size-3">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                      </div>
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span className="font-normal flex-1">{interest.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Date Range */}
            <div className="space-y-2">
              <Label>Holiday Dates</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn("w-full justify-start text-left font-normal", !dateRange && "text-muted-foreground")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateRange?.from ? (
                      dateRange.to ? (
                        <>{format(dateRange.from, "LLL dd, y")} – {format(dateRange.to, "LLL dd, y")}</>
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

            {/* Advanced Filters (collapsible) */}
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="advanced-filters" className="border-none">
                <AccordionTrigger className="text-base font-medium py-2">
                  Advanced Filters
                </AccordionTrigger>
                <AccordionContent className="space-y-6 pt-4">

                  {/* Trip Basics */}
                  <div className="space-y-3">
                    <Label>Trip Basics</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="origin">Origin</Label>
                        <Input id="origin" placeholder="Dallas, TX" value={origin} onChange={(e) => setOrigin(e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="region">Region</Label>
                        <Input id="region" placeholder="Europe" value={region} onChange={(e) => setRegion(e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="travelers">Travelers</Label>
                        <Input id="travelers" type="number" min={1} value={travelers} onChange={(e) => setTravelers(e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="travelType">Travel Type</Label>
                        <select id="travelType" value={travelType} onChange={(e) => setTravelType(e.target.value)}
                          className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm">
                          <option value="beach">Beach</option>
                          <option value="adventure">Adventure</option>
                          <option value="cultural">Cultural</option>
                          <option value="wildlife">Wildlife</option>
                          <option value="food">Food</option>
                          <option value="city">City</option>
                          <option value="mountain">Mountain</option>
                          <option value="luxury">Luxury</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="budgetMin">Budget Min</Label>
                        <Input id="budgetMin" type="number" min={1} value={budgetMin} onChange={(e) => setBudgetMin(e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="budgetMax">Budget Max</Label>
                        <Input id="budgetMax" type="number" min={1} value={budgetMax} onChange={(e) => setBudgetMax(e.target.value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="flightClass">Flight Class</Label>
                        <select id="flightClass" value={flightClass} onChange={(e) => setFlightClass(e.target.value)}
                          className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm">
                          <option value="economy">Economy</option>
                          <option value="premium_economy">Premium Economy</option>
                          <option value="business">Business</option>
                          <option value="first">First</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="currency">Currency</Label>
                        <select id="currency" value={currency} onChange={(e) => setCurrency(e.target.value)}
                          className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm">
                          <option value="USD">USD</option>
                          <option value="EUR">EUR</option>
                          <option value="GBP">GBP</option>
                          <option value="INR">INR</option>
                          <option value="AED">AED</option>
                          <option value="CAD">CAD</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Destination Preferences */}
                  <div className="space-y-3">
                    <Label htmlFor="destinations">Destination Preferences</Label>
                    <div className="flex gap-2">
                      <Input
                        id="destinations"
                        placeholder="Add a destination (e.g., Rome)"
                        value={destinationInput}
                        onChange={(e) => setDestinationInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") { e.preventDefault(); handleAddDestination() }
                        }}
                      />
                      <Button type="button" variant="outline" onClick={handleAddDestination}>Add</Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedDestinations.map((dest) => (
                        <button key={dest} type="button"
                          className="px-3 py-1 rounded-full text-sm border border-primary bg-primary/5"
                          onClick={() => handleDestinationToggle(dest)} title="Click to remove">
                          {dest} ×
                        </button>
                      ))}
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Popular locations</p>
                      <div className="flex flex-wrap gap-2">
                        {POPULAR_DESTINATIONS.map((dest) => {
                          const isSelected = selectedDestinations.includes(dest)
                          return (
                            <button key={dest} type="button"
                              onClick={() => handleDestinationToggle(dest)}
                              className={cn(
                                "px-3 py-1 rounded-full text-sm border transition-colors",
                                isSelected
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border hover:border-primary/50"
                              )}>
                              {dest}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>

                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Submit */}
        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Finding Perfect Destinations…</>
          ) : (
            <><Plane className="mr-2 h-4 w-4" /> Get Recommendations</>
          )}
        </Button>
      </form>

      {/* ── Error banner ── */}
      {error && (
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <p className="text-destructive text-center">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* ── Active results header ── */}
      {recommendations.length > 0 && (
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight">
            {name ? `${name}, here are your` : "Your"} Perfect Destinations
          </h2>
          <p className="text-muted-foreground mt-1">
            Based on your preferences, we recommend these amazing places
          </p>
        </div>
      )}

      {/* ── Active recommendations + reroll ── */}
      <RecommendationsList
        recommendations={recommendations}
        isLoading={isLoading}
        onViewItinerary={openItinerary}
        onReroll={() => fetchRecommendations(true)}
      />

      {/* ── Session history ── */}
      <RecommendationHistory
        previousRecommendations={previousRecommendations}
        onViewItinerary={openItinerary}
      />

      {/* ── Itinerary slide-out ── */}
      <ItinerarySheet
        isOpen={!!activeDestination}
        onClose={closeItinerary}
        itinerary={itinerary}
        isLoading={isItineraryLoading}
        error={itineraryError}
        destinationName={activeDestination?.destination ?? ""}
      />
    </div>
  )
}
