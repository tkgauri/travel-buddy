import { HolidayRecommenderForm } from "@/components/holiday-recommender-form"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 py-12 md:py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-balance mb-4">
            Find Your Perfect Holiday
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Tell us about your travel preferences and we&apos;ll recommend the ideal
            destination for your next adventure
          </p>
        </div>

        {/* Form */}
        <HolidayRecommenderForm />
      </div>
    </main>
  )
}
