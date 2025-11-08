import StatsCard from "@/components/StatsCard";
import TripCard from "@/components/TripCard";
import { Button } from "@/components/ui/button";
import { Plane, DollarSign, Globe, Calendar, Plus } from "lucide-react";
import santoriniImage from '@assets/generated_images/Santorini_Greece_destination_3ead03a2.png';
import kyotoImage from '@assets/generated_images/Kyoto_Japan_temple_adb1d20b.png';
import swissImage from '@assets/generated_images/Swiss_Alps_mountains_6048d38d.png';
import dubaiImage from '@assets/generated_images/Dubai_skyline_night_18632268.png';
import baliImage from '@assets/generated_images/Bali_rice_terraces_bfa7d828.png';
import parisImage from '@assets/generated_images/Paris_Eiffel_Tower_c21a0ab7.png';

export default function DashboardPage() {
  const stats = [
    { icon: Plane, label: "Total Trips", value: "12" },
    { icon: DollarSign, label: "Money Saved", value: "$3,450" },
    { icon: Globe, label: "Countries Visited", value: "8" },
    { icon: Calendar, label: "Upcoming Trips", value: "3" },
  ];

  const trips = [
    {
      id: "1",
      destination: "Santorini, Greece",
      imageUrl: santoriniImage,
      startDate: "Jun 15, 2025",
      endDate: "Jun 22, 2025",
      totalCost: 2450,
      status: "upcoming" as const,
    },
    {
      id: "2",
      destination: "Kyoto, Japan",
      imageUrl: kyotoImage,
      startDate: "Aug 5, 2025",
      endDate: "Aug 15, 2025",
      totalCost: 3200,
      status: "upcoming" as const,
    },
    {
      id: "3",
      destination: "Swiss Alps",
      imageUrl: swissImage,
      startDate: "Dec 20, 2024",
      endDate: "Dec 28, 2024",
      totalCost: 2800,
      status: "completed" as const,
    },
    {
      id: "4",
      destination: "Dubai, UAE",
      imageUrl: dubaiImage,
      startDate: "Mar 10, 2025",
      endDate: "Mar 17, 2025",
      totalCost: 4100,
      status: "draft" as const,
    },
    {
      id: "5",
      destination: "Bali, Indonesia",
      imageUrl: baliImage,
      startDate: "Oct 1, 2024",
      endDate: "Oct 10, 2024",
      totalCost: 1850,
      status: "completed" as const,
    },
    {
      id: "6",
      destination: "Paris, France",
      imageUrl: parisImage,
      startDate: "May 1, 2025",
      endDate: "May 7, 2025",
      totalCost: 2650,
      status: "upcoming" as const,
    },
  ];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Trips</h1>
            <p className="text-muted-foreground">Manage and view all your travel plans</p>
          </div>
          <Button size="lg" data-testid="button-plan-new-trip">
            <Plus className="mr-2 w-5 h-5" />
            Plan New Trip
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-semibold">All Trips</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" data-testid="filter-all">All</Button>
              <Button variant="ghost" size="sm" data-testid="filter-upcoming">Upcoming</Button>
              <Button variant="ghost" size="sm" data-testid="filter-completed">Completed</Button>
              <Button variant="ghost" size="sm" data-testid="filter-draft">Draft</Button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip) => (
            <TripCard
              key={trip.id}
              {...trip}
              onClick={() => console.log(`Viewing trip: ${trip.destination}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
