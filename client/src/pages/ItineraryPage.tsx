import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import DayItineraryCard from "@/components/DayItineraryCard";
import {
  MapPin,
  Calendar,
  Users,
  DollarSign,
  Plane,
  Hotel,
  Cloud,
  Sun,
  Edit,
  Download,
  CreditCard,
} from "lucide-react";
import santoriniImage from '@assets/generated_images/Santorini_Greece_destination_3ead03a2.png';

export default function ItineraryPage() {
  const tripSummary = {
    destination: "Santorini, Greece",
    imageUrl: santoriniImage,
    startDate: "June 15, 2025",
    endDate: "June 22, 2025",
    duration: "7 days",
    travelers: 2,
    totalCost: 2450,
  };

  const days = [
    {
      day: 1,
      date: "June 15, 2025",
      dailyCost: 320,
      activities: [
        {
          time: "10:00 AM",
          title: "Arrive in Santorini",
          description: "Flight arrival and hotel check-in at Oia village",
          cost: 0,
          period: "morning" as const,
        },
        {
          time: "2:00 PM",
          title: "Explore Oia Village",
          description: "Walk through the iconic white and blue streets, visit local shops",
          cost: 50,
          period: "afternoon" as const,
        },
        {
          time: "7:30 PM",
          title: "Sunset Dinner",
          description: "Romantic dinner at a cliffside restaurant with caldera views",
          cost: 120,
          period: "evening" as const,
        },
      ],
    },
    {
      day: 2,
      date: "June 16, 2025",
      dailyCost: 280,
      activities: [
        {
          time: "9:00 AM",
          title: "Red Beach Visit",
          description: "Explore the unique volcanic red sand beach",
          cost: 30,
          period: "morning" as const,
        },
        {
          time: "1:00 PM",
          title: "Wine Tasting Tour",
          description: "Visit local wineries and taste Santorini's famous wines",
          cost: 85,
          period: "afternoon" as const,
        },
        {
          time: "7:00 PM",
          title: "Traditional Greek Dinner",
          description: "Enjoy authentic Greek cuisine in Fira town",
          cost: 90,
          period: "evening" as const,
        },
      ],
    },
    {
      day: 3,
      date: "June 17, 2025",
      dailyCost: 350,
      activities: [
        {
          time: "8:00 AM",
          title: "Catamaran Cruise",
          description: "Full-day sailing trip around the caldera with lunch included",
          cost: 150,
          period: "morning" as const,
        },
        {
          time: "2:00 PM",
          title: "Hot Springs & Volcano",
          description: "Swim in natural hot springs and explore the volcanic islands",
          cost: 0,
          period: "afternoon" as const,
        },
        {
          time: "8:00 PM",
          title: "Seafood Dinner",
          description: "Fresh catch of the day at a harbor-side taverna",
          cost: 110,
          period: "evening" as const,
        },
      ],
    },
  ];

  const accommodation = {
    name: "Oia Castle Hotel",
    rating: 4.8,
    pricePerNight: 180,
    totalNights: 7,
    features: ["Sea View", "Pool", "Breakfast Included"],
  };

  const transport = {
    flight: "Round-trip from New York to Santorini",
    cost: 650,
    details: "Direct flight, 9h 30m",
  };

  const weather = [
    { day: "Mon", temp: "78°F", icon: Sun },
    { day: "Tue", temp: "80°F", icon: Sun },
    { day: "Wed", temp: "76°F", icon: Cloud },
    { day: "Thu", temp: "79°F", icon: Sun },
    { day: "Fri", temp: "81°F", icon: Sun },
  ];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="relative h-64 rounded-2xl overflow-hidden mb-8">
          <img src={tripSummary.imageUrl} alt={tripSummary.destination} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <h1 className="text-4xl font-bold mb-2" data-testid="text-trip-title">{tripSummary.destination}</h1>
            <div className="flex flex-wrap gap-4 text-sm">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {tripSummary.startDate} - {tripSummary.endDate}
              </span>
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                {tripSummary.travelers} travelers
              </span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <Card className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Trip Summary</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" data-testid="button-edit">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
                <Button variant="outline" size="sm" data-testid="button-download">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Destination</p>
                    <p className="font-semibold">{tripSummary.destination}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="font-semibold">{tripSummary.duration}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Travelers</p>
                    <p className="font-semibold">{tripSummary.travelers} people</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total Cost</p>
                    <p className="font-semibold text-2xl text-primary" data-testid="text-total-cost">
                      ${tripSummary.totalCost.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Button size="lg" className="w-full mt-6" data-testid="button-book-trip">
              <CreditCard className="mr-2 w-5 h-5" />
              Book This Trip
            </Button>
          </Card>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Plane className="w-5 h-5 text-primary" />
                Transportation
              </h3>
              <div className="space-y-2">
                <p className="text-sm">{transport.flight}</p>
                <p className="text-xs text-muted-foreground">{transport.details}</p>
                <p className="font-bold text-lg">${transport.cost}</p>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Hotel className="w-5 h-5 text-primary" />
                Accommodation
              </h3>
              <div className="space-y-2">
                <p className="font-medium">{accommodation.name}</p>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">★ {accommodation.rating}</Badge>
                  <Badge variant="outline">{accommodation.totalNights} nights</Badge>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {accommodation.features.map((feature) => (
                    <Badge key={feature} variant="secondary" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
                <p className="font-bold text-lg mt-2">
                  ${accommodation.pricePerNight * accommodation.totalNights}
                </p>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Cloud className="w-5 h-5 text-primary" />
                Weather Forecast
              </h3>
              <div className="space-y-3">
                {weather.map((w, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm font-medium">{w.day}</span>
                    <div className="flex items-center gap-2">
                      <w.icon className="w-4 h-4 text-primary" />
                      <span className="text-sm">{w.temp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl font-bold">Daily Itinerary</h2>
          {days.map((day) => (
            <DayItineraryCard key={day.day} {...day} />
          ))}
        </div>
      </div>
    </div>
  );
}
