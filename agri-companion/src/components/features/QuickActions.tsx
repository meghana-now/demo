import { useState } from "react";
import { MessageCircle, Mic, MapPin, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { ChatAssistant } from "./ChatAssistant";

export const QuickActions = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [listening, setListening] = useState(false);

  const handleVoice = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      toast({
        title: "Voice not supported",
        description: "Your browser doesn't support voice recognition.",
        variant: "destructive",
      });
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = "en-IN";
    rec.onresult = (e: any) => {
      const text = e.results[0][0].transcript;
      toast({
        title: "Voice captured",
        description: `You said: "${text}"`,
      });
      setIsChatOpen(true);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => {
      setListening(false);
      toast({
        title: "Voice error",
        description: "Could not recognize speech. Please try again.",
        variant: "destructive",
      });
    };
    
    setListening(true);
    rec.start();
    toast({
      title: "Listening...",
      description: "Speak your query in Hindi or English.",
    });
  };

  const handlePricePredict = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/predict-price`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            commodity: "Tomato",
            recentPrices: [1700, 1800, 1850, 1900, 1800],
          }),
        }
      );
      const data = await response.json();
      
      toast({
        title: `Price Prediction: ${data.commodity}`,
        description: `Predicted: ₹${data.predicted}/quintal (${data.trend}, ${data.confidence} confidence)`,
      });
    } catch (error) {
      toast({
        title: "Prediction Error",
        description: "Could not fetch price prediction.",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <Card className="border-0 shadow-card bg-card">
        <CardContent className="p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-foreground mb-5">Quick Actions</h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Button
              onClick={() => setIsChatOpen(true)}
              className="flex-col h-auto py-5 gap-2 bg-primary hover:bg-primary/90"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="text-xs">Chat</span>
            </Button>

            <Button
              onClick={handleVoice}
              variant="outline"
              className="flex-col h-auto py-5 gap-2 border-accent/30 hover:bg-accent/10 hover:border-accent"
              disabled={listening}
            >
              <Mic className={`h-5 w-5 text-accent ${listening ? "animate-pulse" : ""}`} />
              <span className="text-xs">{listening ? "Listening" : "Voice"}</span>
            </Button>

            <Button
              onClick={handlePricePredict}
              variant="outline"
              className="flex-col h-auto py-5 gap-2 border-warning/30 hover:bg-warning/10 hover:border-warning"
            >
              <TrendingUp className="h-5 w-5 text-warning" />
              <span className="text-xs">Predict</span>
            </Button>

            <Button
              onClick={() => window.open("https://agmarknet.gov.in/", "_blank")}
              variant="outline"
              className="flex-col h-auto py-5 gap-2 border-primary/30 hover:bg-primary/10 hover:border-primary"
            >
              <MapPin className="h-5 w-5 text-primary" />
              <span className="text-xs">Mandi</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      <ChatAssistant isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </>
  );
};
