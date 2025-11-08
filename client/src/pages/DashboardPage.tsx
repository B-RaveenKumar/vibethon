import StatsCard from "@/components/StatsCard";
import TripCard from "@/components/TripCard";
import { Button } from "@/components/ui/button";
import { Plane, DollarSign, Globe, Calendar, Plus, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import type { Trip } from "@shared/schema";
import { useMemo, useState } from "react";

export default function DashboardPage() {
  const [, setLocation] = useLocation();
  const [filter, setFilter] = useState<"all" | "upcoming" | "completed" | "draft">("all");
  
  const { data: trips = [], isLoading } = useQuery<Trip[]>({
    queryKey: ["/api/trips"],
  });

  const filteredTrips = useMemo(() => {
    if (filter === "all") return trips;
    return trips.filter(trip => trip.status === filter);
  }, [trips, filter]);

  const stats = useMemo(() => {
    const totalTrips = trips.length;
    const upcomingTrips = trips.filter(t => t.status === "upcoming" || t.status === "booked").length;
    const completedTrips = trips.filter(t => t.status === "completed").length;
    const totalSpent = trips
      .filter(t => t.status !== "draft")
      .reduce((sum, t) => sum + (t.totalCost || 0), 0);

    return [
      { icon: Plane, label: "Total Trips", value: totalTrips.toString() },
      { icon: DollarSign, label: "Total Spent", value: `$${totalSpent.toLocaleString()}` },
      { icon: Calendar, label: "Upcoming Trips", value: upcomingTrips.toString() },
      { icon: Globe, label: "Completed Trips", value: completedTrips.toString() },
    ];
  }, [trips]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="w-16 h-16 border-4 text-primary animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your trips...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Trips</h1>
            <p className="text-muted-foreground">Manage and view all your travel plans</p>
          </div>
          <Link href="/plan">
            <Button size="lg" data-testid="button-plan-new-trip">
              <Plus className="mr-2 w-5 h-5" />
              Plan New Trip
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <h2 className="text-2xl font-semibold">All Trips</h2>
            <div className="flex gap-2">
              <Button 
                variant={filter === "all" ? "default" : "ghost"} 
                size="sm" 
                data-testid="filter-all"
                onClick={() => setFilter("all")}
              >
                All
              </Button>
              <Button 
                variant={filter === "upcoming" ? "default" : "ghost"} 
                size="sm" 
                data-testid="filter-upcoming"
                onClick={() => setFilter("upcoming")}
              >
                Upcoming
              </Button>
              <Button 
                variant={filter === "completed" ? "default" : "ghost"} 
                size="sm" 
                data-testid="filter-completed"
                onClick={() => setFilter("completed")}
              >
                Completed
              </Button>
              <Button 
                variant={filter === "draft" ? "default" : "ghost"} 
                size="sm" 
                data-testid="filter-draft"
                onClick={() => setFilter("draft")}
              >
                Draft
              </Button>
            </div>
          </div>
        </div>

        {filteredTrips.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              {filter === "all" 
                ? "No trips yet. Start planning your adventure!" 
                : `No ${filter} trips found.`}
            </p>
            <Link href="/plan">
              <Button data-testid="button-start-planning">
                <Plus className="mr-2 w-4 h-4" />
                Plan Your First Trip
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTrips.map((trip) => (
              <TripCard
                key={trip.id}
                id={trip.id}
                destination={trip.destination}
                imageUrl={trip.imageUrl}
                startDate={trip.startDate}
                endDate={trip.endDate}
                totalCost={trip.totalCost || trip.budget}
                status={trip.status as "draft" | "upcoming" | "completed" | "booked"}
                onClick={() => setLocation(`/itinerary/${trip.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
