import { MapPin, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-farm.jpg";

interface HeroSectionProps {
  location: string;
  onUpdateLocation: () => void;
}

export const HeroSection = ({ location, onUpdateLocation }: HeroSectionProps) => {
  return (
    <section className="relative h-[280px] sm:h-[340px] overflow-hidden">
      {/* Background Image */}
      <img
        src={heroImage}
        alt="Lush Indian farmland at golden hour"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      
      {/* Content */}
      <div className="relative max-w-5xl mx-auto px-6 h-full flex flex-col justify-end pb-8">
        <div className="space-y-3 animate-fade-up">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
            Welcome to{" "}
            <span className="text-primary">KrishiMitra</span>
          </h1>
          <p className="text-muted-foreground flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span>{location}</span>
          </p>
          <div className="flex gap-3 pt-1">
            <Button 
              onClick={onUpdateLocation}
              size="sm"
              className="gap-2 bg-primary hover:bg-primary/90"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Update Location
            </Button>
            <Button 
              variant="outline"
              size="sm"
              className="gap-2 bg-card/80 backdrop-blur-sm"
            >
              Explore
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
