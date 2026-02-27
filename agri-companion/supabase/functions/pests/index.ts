import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const pests = [
  {
    crop: "Cotton",
    pestName: "Pink Bollworm",
    symptoms: "Bore holes in bolls, rosette flowers, deformed lint",
    prevention: "Install pheromone traps, destroy crop residues, use Bt cotton",
    treatment: "Spray bio-pesticides like Spinosad or Emamectin Benzoate"
  },
  {
    crop: "Rice",
    pestName: "Brown Planthopper",
    symptoms: "Yellowing (hopper burn), wilting, circular dead patches",
    prevention: "Avoid excess nitrogen, use resistant varieties, maintain water level",
    treatment: "Spray Imidacloprid or Thiamethoxam, drain water for 3-4 days"
  },
  {
    crop: "Tomato",
    pestName: "Tuta absoluta",
    symptoms: "Mines in leaves, damaged fruits, wilting plants",
    prevention: "Use pheromone traps, remove infested plant parts",
    treatment: "Apply Chlorantraniliprole or Cyantraniliprole spray"
  },
  {
    crop: "Wheat",
    pestName: "Aphids",
    symptoms: "Curled leaves, sticky honeydew, stunted growth",
    prevention: "Early sowing, balanced fertilization, natural predators",
    treatment: "Spray Dimethoate or Imidacloprid, use neem-based products"
  },
  {
    crop: "Sugarcane",
    pestName: "Early Shoot Borer",
    symptoms: "Dead hearts in young shoots, bore holes at base",
    prevention: "Detrash lower leaves, release Trichogramma parasitoids",
    treatment: "Apply Carbofuran granules in soil, spray Chlorpyrifos"
  }
];

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const crop = url.searchParams.get('crop');

    console.log(`Fetching pest data${crop ? ` for crop: ${crop}` : ''}`);

    let filteredPests = pests;
    if (crop) {
      filteredPests = pests.filter(p => 
        p.crop.toLowerCase().includes(crop.toLowerCase())
      );
    }

    return new Response(
      JSON.stringify({ pests: filteredPests }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error("Pests fetch error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
