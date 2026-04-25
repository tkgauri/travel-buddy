import { AIProvider } from "./types"
import { GoogleAIProvider } from "./providers/google"

export function getAIProvider(providerName: string = "google"): AIProvider {
  switch (providerName.toLowerCase()) {
    case "google":
      return new GoogleAIProvider()
    // You can easily add more providers here later:
    // case "openai":
    //   return new OpenAIProvider()
    // case "anthropic":
    //   return new AnthropicProvider()
    default:
      console.warn(`Provider ${providerName} not found. Falling back to Google AI Provider.`)
      return new GoogleAIProvider()
  }
}
