import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, DollarSign, MapPin } from "lucide-react";

interface TripCardProps {
  id: string;
  destination: string;
  imageUrl?: string | null;
  startDate: string;
  endDate: string;
  totalCost: number;
  status: "upcoming" | "completed" | "draft" | "booked";
  onClick?: () => void;
}

export default function TripCard({
  destination,
  imageUrl,
  startDate,
  endDate,
  totalCost,
  status,
  onClick,
}: TripCardProps) {
  const statusColors = {
    upcoming: "bg-chart-1 text-white",
    booked: "bg-chart-2 text-white",
    completed: "bg-muted text-muted-foreground",
    draft: "bg-accent text-accent-foreground",
  };

  const defaultImage = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop";

  return (
    <Card className="overflow-hidden hover-elevate cursor-pointer" onClick={onClick} data-testid={`card-trip-${destination}`}>
      <div className="aspect-video relative overflow-hidden">
        <img src={imageUrl || defaultImage} alt={destination} className="w-full h-full object-cover" />
        <Badge className={`absolute top-3 right-3 ${statusColors[status]}`} data-testid={`badge-status-${status}`}>
          {status}
        </Badge>
      </div>
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-semibold mb-2 flex items-center gap-2" data-testid="text-destination">
            <MapPin className="w-5 h-5 text-primary" />
            {destination}
          </h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{startDate} - {endDate}</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-primary" />
            <span className="text-2xl font-bold" data-testid="text-cost">${totalCost.toLocaleString()}</span>
          </div>
          <Button size="sm" data-testid="button-view-trip">View Trip</Button>
        </div>
      </div>
    </Card>
  );
}
