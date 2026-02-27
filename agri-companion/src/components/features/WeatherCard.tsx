import { Sun, Droplets, Wind } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface WeatherData {
  location: string;
  temp: number;
  humidity: number;
  windSpeed: number;
  description: string;
}

interface WeatherCardProps {
  data?: WeatherData;
}

const defaultData: WeatherData = {
  location: "Rangareddy District",
  temp: 28,
  humidity: 65,
  windSpeed: 12,
  description: "Partly Cloudy",
};

export const WeatherCard = ({ data = defaultData }: WeatherCardProps) => {
  return (
    <Card className="border-0 shadow-card bg-card">
      <CardContent className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          {/* Main weather info */}
          <div className="flex items-center gap-5">
            <div className="p-4 rounded-2xl bg-warning/10">
              <Sun className="h-10 w-10 text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{data.location}</p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-foreground">{data.temp}°</span>
                <span className="text-muted-foreground">C</span>
              </div>
              <p className="text-sm text-muted-foreground">{data.description}</p>
            </div>
          </div>

          {/* Weather details */}
          <div className="flex gap-8">
            <div className="text-center">
              <div className="p-2.5 rounded-xl bg-info/10 mx-auto w-fit mb-2">
                <Droplets className="h-4 w-4 text-info" />
              </div>
              <p className="text-lg font-semibold text-foreground">{data.humidity}%</p>
              <p className="text-xs text-muted-foreground">Humidity</p>
            </div>
            <div className="text-center">
              <div className="p-2.5 rounded-xl bg-primary/10 mx-auto w-fit mb-2">
                <Wind className="h-4 w-4 text-primary" />
              </div>
              <p className="text-lg font-semibold text-foreground">{data.windSpeed}</p>
              <p className="text-xs text-muted-foreground">km/h</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
