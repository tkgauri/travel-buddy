# Holiday Recommender & Itinerary Builder

A modern, highly intelligent web application built with [Next.js](https://nextjs.org), designed to act as an elite travel concierge. It curates personalized holiday recommendations and builds deeply structured, day-by-day itineraries based on traveler preferences, utilizing state-of-the-art Generative AI. 

## Features

- **Smart AI Recommendations**: Uses Google Gemini to analyze travel interests, budget, flight class, and dates to recommend top destinations perfectly suited to the user.
- **Negative Prompting / "Rerolls"**: Users can effortlessly hit "Generate Alternative Destinations", which algorithmically excludes previously seen destinations to dynamically render completely novel recommendations every time. 
- **Predictive Itinerary Builder**: Slide-out Sheet UI automatically generates a logically structured, day-by-day vacation itinerary. It takes travel dates into account to summarize destination weather forecasts, categorizing "Morning", "Afternoon", and "Evening" activities strategically.
- **Session Caching**: Built-in memory and caching prevent duplicated API triggers, seamlessly preserving history within the current session inside a "Previously Viewed" drawer.

## 🚀 Getting Started (If You Cloned the Project)

### 1. Install Dependencies
Make sure you have Node.js installed, then run the standard install command inside the repository directory:
```bash
npm install
```
*(Note: If you prefer `pnpm`, simply run `pnpm install`.)*

### 2. Configure the API Key 
Because this platform speaks directly to AI models to generate its stunning itineraries, **you must provide a Google Generative AI API Key.**

1. In the root directory (alongside `package.json`), create a new file named `.env.local`
2. Add your Gemini API key to it exactly like this:
```env
GOOGLE_GENERATIVE_AI_API_KEY=your_actual_key_goes_here
```
*(You can get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey))*

### 3. Run the Development Server
Once your `.env.local` is fully configured, spin up the Next.js server!

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to experience the Recommender!

## Tech Stack
- Frontend: Next.js 14 (App Router), React, TailwindCSS, Shadcn UI
- AI Integration: Vercel AI SDK (`@ai-sdk/google`)
- Validation: Zod Schema enforcement
