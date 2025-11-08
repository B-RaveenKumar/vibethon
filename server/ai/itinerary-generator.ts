import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface ItineraryRequest {
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  travelers: number;
  preferences?: string[];
  additionalNotes?: string;
}

interface Activity {
  time: string;
  title: string;
  description: string;
  cost: number;
  period: "morning" | "afternoon" | "evening";
}

interface DayPlan {
  day: number;
  date: string;
  dailyCost: number;
  activities: Activity[];
}

interface Itinerary {
  destination: string;
  days: DayPlan[];
  accommodation: {
    name: string;
    rating: number;
    pricePerNight: number;
    totalNights: number;
    features: string[];
  };
  transport: {
    flight: string;
    cost: number;
    details: string;
  };
  totalCost: number;
  weatherSummary: string;
}

export async function generateItinerary(request: ItineraryRequest): Promise<Itinerary> {
  const { destination, startDate, endDate, budget, travelers, preferences, additionalNotes } = request;

  // Calculate number of days
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const preferencesText = preferences && preferences.length > 0 
    ? `The traveler is interested in: ${preferences.join(", ")}.` 
    : "";

  const notesText = additionalNotes ? `Additional requirements: ${additionalNotes}` : "";

  const prompt = `You are an expert travel planner AI. Create a detailed ${diffDays}-day itinerary for ${travelers} traveler(s) visiting ${destination} from ${startDate} to ${endDate} with a budget of $${budget}.

${preferencesText}
${notesText}

IMPORTANT: You must respond with valid JSON only, following this exact structure:

{
  "destination": "${destination}",
  "days": [
    {
      "day": 1,
      "date": "formatted date",
      "dailyCost": number,
      "activities": [
        {
          "time": "HH:MM AM/PM",
          "title": "Activity name",
          "description": "Brief description",
          "cost": number (in USD),
          "period": "morning" | "afternoon" | "evening"
        }
      ]
    }
  ],
  "accommodation": {
    "name": "Hotel name",
    "rating": number (out of 5),
    "pricePerNight": number,
    "totalNights": ${diffDays},
    "features": ["feature1", "feature2"]
  },
  "transport": {
    "flight": "Flight description",
    "cost": number,
    "details": "Flight details"
  },
  "totalCost": number (sum of all costs),
  "weatherSummary": "Brief weather description"
}

Requirements:
- Create ${diffDays} day plans with 3-4 activities per day
- Each activity should have realistic costs that fit within the budget
- Include morning, afternoon, and evening activities
- Provide accommodation recommendations
- Include transportation (flights/trains)
- Total cost should be close to but not exceed the budget of $${budget}
- Weather summary should be realistic for the destination and time of year
- Activities should align with the traveler's preferences if provided`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a professional travel planner. Always respond with valid JSON matching the requested format exactly."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No content received from OpenAI");
    }

    const itinerary = JSON.parse(content) as Itinerary;
    
    // Validate the response has required fields
    if (!itinerary.days || !itinerary.accommodation || !itinerary.transport) {
      throw new Error("Invalid itinerary format received");
    }

    return itinerary;
  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw new Error(`Failed to generate itinerary: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
