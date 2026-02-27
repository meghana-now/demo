import { Sprout, TrendingUp, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface MarketPrice {
  commodity: string;
  market: string;
  price: string;
  trend: "up" | "down" | "stable";
}

interface CropRecommendationProps {
  soilPh?: number;
  nitrogen?: string;
  recommendedCrops?: string[];
  marketPrices?: MarketPrice[];
}

const defaultPrices: MarketPrice[] = [
  { commodity: "Tomato", market: "Gaddiannaram", price: "1,800", trend: "up" },
  { commodity: "Paddy", market: "Warangal", price: "2,100", trend: "stable" },
  { commodity: "Onion", market: "Nizamabad", price: "3,200", trend: "up" },
];

export const CropRecommendation = ({
  soilPh = 6.8,
  nitrogen = "Medium",
  recommendedCrops = ["Green Gram", "Black Gram", "Maize"],
  marketPrices = defaultPrices,
}: CropRecommendationProps) => {
  return (
    <Card className="border-0 shadow-card bg-card">
      <CardContent className="p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Crop Recommendations */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-success/10">
                <Sprout className="h-4 w-4 text-success" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Crop Recommendations</h3>
            </div>
            
            <div className="p-4 rounded-xl bg-success/5 border border-success/10">
              <p className="text-sm text-foreground mb-3">
                Based on soil pH <span className="font-semibold text-primary">{soilPh}</span> and 
                nitrogen <span className="font-semibold text-primary">{nitrogen}</span>:
              </p>
              <div className="flex flex-wrap gap-2">
                {recommendedCrops.map((crop) => (
                  <Badge 
                    key={crop} 
                    variant="secondary"
                    className="bg-success/15 text-success hover:bg-success/20 border-0"
                  >
                    {crop}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Market Prices */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-accent/10">
                <TrendingUp className="h-4 w-4 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Market Prices</h3>
            </div>

            <div className="space-y-2">
              {marketPrices.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-xl bg-secondary/30"
                >
                  <div>
                    <p className="font-medium text-foreground text-sm">{item.commodity}</p>
                    <p className="text-xs text-muted-foreground">{item.market}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-primary">₹{item.price}</span>
                    {item.trend === "up" && (
                      <ArrowUpRight className="h-4 w-4 text-success" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
