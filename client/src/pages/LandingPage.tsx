import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FeatureCard from "@/components/FeatureCard";
import { Sparkles, DollarSign, Settings, ArrowRight, CheckCircle } from "lucide-react";
import heroImage from '@assets/generated_images/Hero_tropical_beach_sunset_20f09466.png';

export default function LandingPage() {
  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered Planning",
      description: "Our advanced AI creates personalized itineraries tailored to your preferences, budget, and travel style.",
    },
    {
      icon: DollarSign,
      title: "Cost Optimization",
      description: "Get the best value for your money with smart budget allocation and cost-effective recommendations.",
    },
    {
      icon: Settings,
      title: "Full Customization",
      description: "Easily adjust your itinerary, add activities, or modify duration to perfectly match your needs.",
    },
  ];

  const steps = [
    {
      number: 1,
      title: "Tell Us Your Dream",
      description: "Share your destination, budget, dates, and preferences",
    },
    {
      number: 2,
      title: "AI Creates Your Plan",
      description: "Our AI generates a detailed day-by-day itinerary with activities and costs",
    },
    {
      number: 3,
      title: "Book & Explore",
      description: "Review, customize, and book your perfect trip with confidence",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Travel destination" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6" data-testid="text-hero-title">
            Plan Your Dream Trip with AI
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get personalized itineraries, cost estimates, and travel recommendations powered by artificial intelligence
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-xl mx-auto">
            <Input
              placeholder="Where do you want to go?"
              className="h-12 bg-white/90 backdrop-blur-md border-white/20"
              data-testid="input-destination"
            />
            <Button size="lg" className="h-12 px-8 whitespace-nowrap" data-testid="button-start-planning">
              Start Planning <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose TravelAI?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the future of travel planning with intelligent recommendations and seamless booking
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">Three simple steps to your perfect vacation</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-primary rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold text-primary-foreground mb-4">
              Ready to Start Your Adventure?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Join thousands of travelers who plan smarter with TravelAI
            </p>
            <Button size="lg" variant="secondary" className="h-12 px-8" data-testid="button-get-started">
              Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 border-t">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-trips">10,000+</p>
              <p className="text-muted-foreground">Trips Planned</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-savings">$2M+</p>
              <p className="text-muted-foreground">Total Savings</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-satisfaction">98%</p>
              <p className="text-muted-foreground">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
