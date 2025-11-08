import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Coffee, Sun, Moon, DollarSign } from "lucide-react";

interface Activity {
  time: string;
  title: string;
  description: string;
  cost: number;
  period: "morning" | "afternoon" | "evening";
}

interface DayItineraryCardProps {
  day: number;
  date: string;
  activities: Activity[];
  dailyCost: number;
}

export default function DayItineraryCard({ day, date, activities, dailyCost }: DayItineraryCardProps) {
  const periodIcons = {
    morning: Coffee,
    afternoon: Sun,
    evening: Moon,
  };

  return (
    <Card className="p-6" data-testid={`card-day-${day}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold">Day {day}</h3>
          <p className="text-muted-foreground">{date}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Daily Cost</p>
          <p className="text-xl font-bold text-primary" data-testid={`text-daily-cost-${day}`}>${dailyCost}</p>
        </div>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => {
          const PeriodIcon = periodIcons[activity.period];
          return (
            <div key={index} className="flex gap-4 p-4 rounded-lg bg-muted/50 hover-elevate">
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <PeriodIcon className="w-5 h-5 text-primary" />
                </div>
                <Badge variant="outline" className="text-xs">{activity.time}</Badge>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">{activity.title}</h4>
                <p className="text-sm text-muted-foreground mb-2">{activity.description}</p>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="w-4 h-4 text-primary" />
                  <span className="font-medium">${activity.cost}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
