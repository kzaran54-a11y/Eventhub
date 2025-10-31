import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  id: string;
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
}

export function StatsCard({ id, title, value, icon: Icon, trend }: StatsCardProps) {
  return (
    <Card className="p-6" data-testid={`card-stat-${id}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1" data-testid={`text-label-${id}`}>
            {title}
          </p>
          <p className="text-4xl font-bold" data-testid={`text-value-${id}`}>
            {value}
          </p>
          {trend && (
            <p className="text-sm text-muted-foreground mt-2" data-testid={`text-trend-${id}`}>
              {trend}
            </p>
          )}
        </div>
        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      </div>
    </Card>
  );
}
