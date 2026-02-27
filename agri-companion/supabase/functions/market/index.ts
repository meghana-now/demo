import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Sample market data (simulating Agmarknet data)
const marketData = [
  { commodity: "Tomato", market: "Gaddiannaram", state: "Telangana", modal_price: "1800", min_price: "1500", max_price: "2200", arrival_date: "2024-01-15" },
  { commodity: "Paddy", market: "Warangal", state: "Telangana", modal_price: "2100", min_price: "1900", max_price: "2300", arrival_date: "2024-01-15" },
  { commodity: "Onion", market: "Nizamabad", state: "Telangana", modal_price: "3200", min_price: "2800", max_price: "3600", arrival_date: "2024-01-15" },
  { commodity: "Cotton", market: "Adilabad", state: "Telangana", modal_price: "6500", min_price: "6000", max_price: "7000", arrival_date: "2024-01-15" },
  { commodity: "Maize", market: "Karimnagar", state: "Telangana", modal_price: "1950", min_price: "1800", max_price: "2100", arrival_date: "2024-01-15" },
  { commodity: "Soybean", market: "Nagpur", state: "Maharashtra", modal_price: "4800", min_price: "4500", max_price: "5100", arrival_date: "2024-01-15" },
  { commodity: "Wheat", market: "Indore", state: "Madhya Pradesh", modal_price: "2400", min_price: "2200", max_price: "2600", arrival_date: "2024-01-15" },
  { commodity: "Green Gram", market: "Kurnool", state: "Andhra Pradesh", modal_price: "7200", min_price: "6800", max_price: "7600", arrival_date: "2024-01-15" },
  { commodity: "Black Gram", market: "Guntur", state: "Andhra Pradesh", modal_price: "6800", min_price: "6400", max_price: "7200", arrival_date: "2024-01-15" },
  { commodity: "Groundnut", market: "Rajkot", state: "Gujarat", modal_price: "5500", min_price: "5200", max_price: "5800", arrival_date: "2024-01-15" }
];

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const crop = url.searchParams.get('crop');
    const state = url.searchParams.get('state');
    const limit = parseInt(url.searchParams.get('limit') || '10');

    console.log(`Fetching market data - crop: ${crop}, state: ${state}, limit: ${limit}`);

    let filtered = marketData;
    
    if (crop) {
      filtered = filtered.filter(m => 
        m.commodity.toLowerCase().includes(crop.toLowerCase())
      );
    }
    
    if (state) {
      filtered = filtered.filter(m => 
        m.state.toLowerCase().includes(state.toLowerCase())
      );
    }

    const records = filtered.slice(0, limit);

    return new Response(
      JSON.stringify({ 
        source: "sample",
        records,
        total: records.length 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error("Market data error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
