import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const schemes = [
  {
    id: "pm-kisan",
    name: "PM-KISAN",
    summary: "Direct income support of ₹6,000 per year to farmer families",
    eligibility: "All landholding farmer families with cultivable land",
    applyUrl: "https://pmkisan.gov.in",
    docs: ["Aadhar Card", "Bank Account Details", "Land Ownership Documents"],
    amount: "₹6,000/year"
  },
  {
    id: "pmfby",
    name: "PM Fasal Bima Yojana",
    summary: "Comprehensive crop insurance against natural calamities",
    eligibility: "All farmers growing notified crops in notified areas",
    applyUrl: "https://pmfby.gov.in",
    docs: ["Kisan Credit Card", "Land Records", "Bank Account", "Aadhar"],
    premium: "2% for Kharif, 1.5% for Rabi crops"
  },
  {
    id: "kcc",
    name: "Kisan Credit Card",
    summary: "Credit facility for farmers at subsidized interest rates",
    eligibility: "All farmers, sharecroppers, tenant farmers",
    applyUrl: "https://www.pmkisan.gov.in/kcc/",
    docs: ["Identity Proof", "Address Proof", "Land Documents"],
    interestRate: "4% p.a. (with timely repayment)"
  },
  {
    id: "pkvy",
    name: "Paramparagat Krishi Vikas Yojana",
    summary: "Promotes organic farming with financial assistance",
    eligibility: "Groups of 50+ farmers with 50 acres cluster",
    applyUrl: "https://pgsindia-ncof.gov.in/pkvy/",
    docs: ["Group Formation Documents", "Land Records"],
    amount: "₹50,000/hectare over 3 years"
  },
  {
    id: "smam",
    name: "Sub-Mission on Agricultural Mechanization",
    summary: "Subsidies on farm machinery and equipment",
    eligibility: "Individual farmers, FPOs, cooperatives",
    applyUrl: "https://agrimachinery.nic.in/",
    docs: ["Identity Proof", "Land Records", "Bank Details"],
    subsidy: "40-50% on equipment cost"
  }
];

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  console.log("Fetching government schemes");

  return new Response(
    JSON.stringify({ schemes }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  );
});
