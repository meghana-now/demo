import { FlaskConical } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface SoilData {
  ph: number;
  nitrogen: string;
  nitrogenLevel: number;
  phosphorus: string;
  phosphorusLevel: number;
  potassium: string;
  potassiumLevel: number;
  organicCarbon: string;
}

interface SoilStatusProps {
  data?: SoilData;
}

const defaultData: SoilData = {
  ph: 6.7,
  nitrogen: "Medium",
  nitrogenLevel: 55,
  phosphorus: "Low",
  phosphorusLevel: 25,
  potassium: "High",
  potassiumLevel: 85,
  organicCarbon: "0.9%",
};

const getLevelColor = (level: number) => {
  if (level < 30) return "bg-destructive";
  if (level < 60) return "bg-warning";
  return "bg-success";
};

export const SoilStatus = ({ data = defaultData }: SoilStatusProps) => {
  const nutrients = [
    { label: "Nitrogen (N)", value: data.nitrogen, level: data.nitrogenLevel },
    { label: "Phosphorus (P)", value: data.phosphorus, level: data.phosphorusLevel },
    { label: "Potassium (K)", value: data.potassium, level: data.potassiumLevel },
  ];

  return (
    <Card className="border-0 shadow-card bg-card h-full">
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-foreground">Soil Health</h3>
          <div className="p-2.5 rounded-xl bg-accent/10">
            <FlaskConical className="h-4 w-4 text-accent" />
          </div>
        </div>

        {/* pH Level */}
        <div className="p-4 rounded-xl bg-primary/5 text-center mb-5">
          <p className="text-xs text-muted-foreground mb-1">Soil pH</p>
          <p className="text-3xl font-bold text-primary">{data.ph}</p>
          <p className="text-xs text-muted-foreground mt-1">Slightly Acidic</p>
        </div>

        {/* Nutrient Levels */}
        <div className="space-y-3">
          {nutrients.map((nutrient) => (
            <div key={nutrient.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">{nutrient.label}</span>
                <span className="text-muted-foreground text-xs">{nutrient.value}</span>
              </div>
              <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${getLevelColor(nutrient.level)}`}
                  style={{ width: `${nutrient.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Organic Carbon */}
        <div className="pt-4 mt-4 border-t border-border/50">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Organic Carbon</span>
            <span className="font-medium text-foreground">{data.organicCarbon}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
