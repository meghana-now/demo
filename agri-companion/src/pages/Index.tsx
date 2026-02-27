import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/features/HeroSection";
import { StatsBar } from "@/components/features/StatsBar";
import { WeatherCard } from "@/components/features/WeatherCard";
import { CropRecommendation } from "@/components/features/CropRecommendation";
import { SoilStatus } from "@/components/features/SoilStatus";
import { AlertsPanel } from "@/components/features/AlertsPanel";
import { QuickActions } from "@/components/features/QuickActions";
import { SchemesSection } from "@/components/features/SchemesSection";
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const [location, setLocation] = useState("Rangareddy District, Telangana");

  const handleUpdateLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation(`${pos.coords.latitude.toFixed(2)}°N, ${pos.coords.longitude.toFixed(2)}°E`);
          toast({
            title: "Location Updated",
            description: "Your current location has been detected.",
          });
        },
        () => {
          toast({
            title: "Location Error",
            description: "Could not detect your location. Please try again.",
            variant: "destructive",
          });
        }
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <HeroSection location={location} onUpdateLocation={handleUpdateLocation} />
        <StatsBar />

        {/* Clean minimal cards layout - centered with max-width */}
        <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">
          {/* Weather Section */}
          <section className="animate-fade-up" style={{ animationDelay: "100ms" }}>
            <WeatherCard />
          </section>

          {/* Two column grid for medium cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="animate-fade-up" style={{ animationDelay: "150ms" }}>
              <SoilStatus />
            </section>
            <section className="animate-fade-up" style={{ animationDelay: "200ms" }}>
              <AlertsPanel />
            </section>
          </div>

          {/* Crop Recommendation - Full width */}
          <section className="animate-fade-up" style={{ animationDelay: "250ms" }}>
            <CropRecommendation />
          </section>

          {/* Quick Actions */}
          <section className="animate-fade-up" style={{ animationDelay: "300ms" }}>
            <QuickActions />
          </section>

          {/* Government Schemes */}
          <section className="animate-fade-up" style={{ animationDelay: "350ms" }}>
            <SchemesSection />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
