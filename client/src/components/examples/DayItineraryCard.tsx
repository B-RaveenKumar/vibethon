import DayItineraryCard from '../DayItineraryCard';

export default function DayItineraryCardExample() {
  const activities = [
    {
      time: "9:00 AM",
      title: "Acropolis Tour",
      description: "Explore the ancient Parthenon and learn about Greek history",
      cost: 45,
      period: "morning" as const,
    },
    {
      time: "2:00 PM",
      title: "Plaka District Walking Tour",
      description: "Wander through charming streets and enjoy local cuisine",
      cost: 30,
      period: "afternoon" as const,
    },
    {
      time: "7:00 PM",
      title: "Sunset at Cape Sounion",
      description: "Watch the sunset at the Temple of Poseidon",
      cost: 55,
      period: "evening" as const,
    },
  ];

  return (
    <DayItineraryCard
      day={1}
      date="June 15, 2025"
      activities={activities}
      dailyCost={130}
    />
  );
}
