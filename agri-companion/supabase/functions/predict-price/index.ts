import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: "POST method required" }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  try {
    const { commodity, recentPrices } = await req.json();

    if (!recentPrices || !Array.isArray(recentPrices) || recentPrices.length === 0) {
      return new Response(
        JSON.stringify({ error: "recentPrices array required" }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Predicting price for ${commodity || 'commodity'} with ${recentPrices.length} historical prices`);

    // Calculate moving average
    const avg = Math.round(recentPrices.reduce((a: number, b: number) => a + b, 0) / recentPrices.length);
    
    // Simple trend analysis
    const trend = recentPrices.length >= 2 
      ? (recentPrices[recentPrices.length - 1] - recentPrices[0]) / recentPrices[0]
      : 0;
    
    // Predicted price with slight upward bias (typical for agricultural commodities)
    const trendFactor = Math.min(Math.max(trend, -0.1), 0.1); // Cap at ±10%
    const predicted = Math.round(avg * (1 + trendFactor + 0.02)); // +2% base growth

    // Confidence based on data points
    const confidence = Math.min(recentPrices.length * 10, 80);

    return new Response(
      JSON.stringify({ 
        commodity,
        predicted, 
        avg,
        trend: trend > 0.02 ? "rising" : trend < -0.02 ? "falling" : "stable",
        confidence: `${confidence}%`
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error("Price prediction error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
