import { useEffect, useState } from "react";
import { FileText, ExternalLink, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Scheme {
  id: string;
  name: string;
  summary: string;
  eligibility?: string;
  applyUrl: string;
  docs?: string[];
  amount?: string;
  premium?: string;
  interestRate?: string;
  subsidy?: string;
}

export const SchemesSection = () => {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/schemes`,
          {
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
            },
          }
        );
        const data = await response.json();
        setSchemes(data.schemes || []);
      } catch (error) {
        console.error("Failed to fetch schemes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSchemes();
  }, []);

  if (loading) {
    return (
      <Card className="border-0 shadow-card bg-card">
        <CardContent className="p-6 sm:p-8">
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-secondary rounded w-1/3"></div>
            <div className="h-16 bg-secondary rounded"></div>
            <div className="h-16 bg-secondary rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-card bg-card">
      <CardContent className="p-6 sm:p-8">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-success/10">
              <FileText className="h-4 w-4 text-success" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Government Schemes</h3>
          </div>
          <Button variant="ghost" size="sm" className="text-primary gap-1">
            View All
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {schemes.slice(0, 4).map((scheme) => (
            <div
              key={scheme.id}
              className="p-4 rounded-xl bg-secondary/30 border border-border/30 hover:border-primary/20 transition-colors group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground text-sm group-hover:text-primary transition-colors">
                    {scheme.name}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {scheme.summary}
                  </p>
                  {(scheme.amount || scheme.subsidy || scheme.interestRate) && (
                    <Badge 
                      variant="secondary" 
                      className="mt-2 bg-success/10 text-success border-0 text-xs"
                    >
                      {scheme.amount || scheme.subsidy || scheme.interestRate}
                    </Badge>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 h-7 w-7 rounded-full hover:bg-primary/10"
                  onClick={() => window.open(scheme.applyUrl, "_blank")}
                >
                  <ExternalLink className="h-3.5 w-3.5 text-primary" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
