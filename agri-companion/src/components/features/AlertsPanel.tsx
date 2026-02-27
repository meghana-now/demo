import { Bug, AlertTriangle, Bell } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface PestAlert {
  crop: string;
  pest: string;
  recommendation: string;
}

interface PriceAlert {
  commodity: string;
  price: string;
  reason: string;
}

interface AlertsPanelProps {
  pestAlerts?: PestAlert[];
  priceAlerts?: PriceAlert[];
}

const defaultPestAlerts: PestAlert[] = [
  {
    crop: "Cotton",
    pest: "Pink Bollworm",
    recommendation: "Install pheromone traps. Use bio-pesticides early.",
  },
];

const defaultPriceAlerts: PriceAlert[] = [
  {
    commodity: "Onion",
    price: "3,200",
    reason: "Demand spike expected",
  },
];

export const AlertsPanel = ({
  pestAlerts = defaultPestAlerts,
  priceAlerts = defaultPriceAlerts,
}: AlertsPanelProps) => {
  return (
    <Card className="border-0 shadow-card bg-card h-full">
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-foreground">Alerts</h3>
          <div className="p-2.5 rounded-xl bg-destructive/10">
            <Bell className="h-4 w-4 text-destructive" />
          </div>
        </div>

        <div className="space-y-3">
          {/* Pest Alerts */}
          {pestAlerts.map((alert, index) => (
            <div
              key={`pest-${index}`}
              className="p-4 rounded-xl bg-destructive/5 border border-destructive/10"
            >
              <div className="flex gap-3">
                <div className="p-2 rounded-lg bg-destructive/10 h-fit">
                  <Bug className="h-4 w-4 text-destructive" />
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-foreground text-sm">
                    {alert.crop} — {alert.pest}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {alert.recommendation}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Price Alerts */}
          {priceAlerts.map((alert, index) => (
            <div
              key={`price-${index}`}
              className="p-4 rounded-xl bg-warning/5 border border-warning/10"
            >
              <div className="flex gap-3">
                <div className="p-2 rounded-lg bg-warning/10 h-fit">
                  <AlertTriangle className="h-4 w-4 text-warning" />
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-foreground text-sm">
                    {alert.commodity} — ₹{alert.price}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {alert.reason}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
