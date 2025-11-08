import FeatureCard from '../FeatureCard';
import { Sparkles } from 'lucide-react';

export default function FeatureCardExample() {
  return (
    <FeatureCard
      icon={Sparkles}
      title="AI-Powered Planning"
      description="Our advanced AI creates personalized itineraries tailored to your preferences, budget, and travel style."
    />
  );
}
