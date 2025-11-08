import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, DollarSign, Users, Sparkles } from "lucide-react";
import { useState } from "react";

export default function PlanTripPage() {
  const [formData, setFormData] = useState({
    destination: "",
    budget: "",
    startDate: "",
    endDate: "",
    travelers: "2",
    preferences: "",
  });

  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);

  const preferenceOptions = [
    "Adventure Sports",
    "Cultural Sites",
    "Beach & Relaxation",
    "Food & Dining",
    "Shopping",
    "Nightlife",
    "Nature & Wildlife",
    "Photography",
  ];

  const togglePreference = (pref: string) => {
    setSelectedPreferences((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Generating itinerary...', { ...formData, preferences: selectedPreferences });
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Sparkles className="w-10 h-10 text-primary" />
            Plan Your Perfect Trip
          </h1>
          <p className="text-xl text-muted-foreground">
            Tell us about your dream vacation and let AI create a personalized itinerary
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="destination" className="text-base">Where do you want to go?</Label>
              <Input
                id="destination"
                placeholder="e.g., Santorini, Greece"
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                className="h-12"
                data-testid="input-destination"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="startDate" className="text-base flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Start Date
                </Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="h-12"
                  data-testid="input-start-date"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endDate" className="text-base flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  End Date
                </Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="h-12"
                  data-testid="input-end-date"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="budget" className="text-base flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Budget (USD)
                </Label>
                <Input
                  id="budget"
                  type="number"
                  placeholder="5000"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="h-12"
                  data-testid="input-budget"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="travelers" className="text-base flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Number of Travelers
                </Label>
                <Input
                  id="travelers"
                  type="number"
                  min="1"
                  value={formData.travelers}
                  onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                  className="h-12"
                  data-testid="input-travelers"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-base">Travel Preferences</Label>
              <div className="flex flex-wrap gap-2">
                {preferenceOptions.map((pref) => (
                  <Badge
                    key={pref}
                    variant={selectedPreferences.includes(pref) ? "default" : "outline"}
                    className="cursor-pointer hover-elevate active-elevate-2"
                    onClick={() => togglePreference(pref)}
                    data-testid={`badge-preference-${pref.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {pref}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="preferences" className="text-base">Additional Notes (Optional)</Label>
              <Textarea
                id="preferences"
                placeholder="Any specific requirements or preferences? e.g., 'I prefer budget hotels', 'I want to visit museums', etc."
                value={formData.preferences}
                onChange={(e) => setFormData({ ...formData, preferences: e.target.value })}
                rows={4}
                data-testid="textarea-notes"
              />
            </div>

            <Button type="submit" size="lg" className="w-full h-12" data-testid="button-generate">
              <Sparkles className="mr-2 w-5 h-5" />
              Generate AI Itinerary
            </Button>
          </form>
        </Card>

        <div className="mt-8 p-6 bg-muted/50 rounded-lg">
          <h3 className="font-semibold mb-2">What happens next?</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>✓ AI analyzes your preferences and budget</li>
            <li>✓ Creates day-by-day itinerary with activities</li>
            <li>✓ Provides cost breakdown and recommendations</li>
            <li>✓ Suggests accommodations and transportation</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
