import type { NextApiRequest, NextApiResponse } from 'next';
import { GoogleGenAI, Type } from "@google/genai";
import { InferredParameters, JewelryType, MetalType, Complexity } from "../../types";
import { MASTER_TEMPLATES } from "../../constants";

// Increase body size limit to 10MB for image uploads
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { base64Image, mimeType } = req.body;

  if (!base64Image || !mimeType) {
    return res.status(400).json({ error: 'Missing required parameters' });
  }

  if (!process.env.API_KEY) {
    return res.status(500).json({ error: "API Key is missing. Please check your environment variables." });
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Analyze this jewelry image to infer parameters for manufacturing and pricing.
    
    CRITICAL: You must identify the specific "Subtype" of the jewelry style to match it against a database of templates.
    
    Subtype Keywords to look for:
    - Rings: Solitaire, Halo, Three Stone, Eternity (Full/Half), Statement/Cocktail, Signet, Cluster, Band.
    - Earrings: Stud, Halo Stud, Dangler/Drop, Hoop, Statement.
    - Necklaces: Pendant, Chain, Tennis, Locket, Choker.
    - Bracelets: Tennis, Chain, Bangle, Cuff, Charm.

    Infer:
    1. Jewelry Type (Ring, Earring, etc.)
    2. Subtype (The specific style from above)
    3. Metal Type (Gold 14K, Platinum, etc.)
    4. Metal Weight (Estimate in grams based on visual volume)
    5. Gemstone Type (Diamond, Sapphire, etc.)
    6. Total Carat Weight (Estimate total visible weight)
    7. Complexity (Low/Medium/High)

    Provide a confidence score (0-100).
    - If the image matches a standard commercial style clearly, score > 80.
    - If ambiguous, score < 70.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image
            }
          },
          {
            text: prompt
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            jewelryType: { type: Type.STRING, enum: Object.values(JewelryType) },
            subtype: { type: Type.STRING, description: "Style keyword like Solitaire, Halo, Tennis, Hoop, etc." },
            metalType: { type: Type.STRING, enum: Object.values(MetalType) },
            metalWeightGrams: { type: Type.NUMBER, description: "Estimated weight of the metal in grams" },
            gemstoneType: { type: Type.STRING, description: "Primary gemstone type e.g., Diamond, Sapphire" },
            gemstoneCount: { type: Type.INTEGER, description: "Approximate count of visible stones" },
            gemstoneTotalCarat: { type: Type.NUMBER, description: "Total estimated carat weight of all stones" },
            complexity: { type: Type.STRING, enum: Object.values(Complexity) },
            confidenceScore: { type: Type.INTEGER, description: "Confidence in analysis from 0 to 100" },
            reasoning: { type: Type.STRING, description: "Brief explanation of why these parameters were chosen" }
          },
          required: ["jewelryType", "subtype", "metalType", "metalWeightGrams", "complexity", "confidenceScore"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const rawData = JSON.parse(text);
    
    // Initial Data Construction
    let data: InferredParameters = {
      jewelryType: rawData.jewelryType || JewelryType.OTHER,
      subtype: rawData.subtype || 'Unknown',
      metalType: rawData.metalType || MetalType.GOLD_14K,
      metalWeightGrams: typeof rawData.metalWeightGrams === 'number' ? rawData.metalWeightGrams : 0,
      gemstoneType: rawData.gemstoneType || 'None',
      gemstoneCount: typeof rawData.gemstoneCount === 'number' ? rawData.gemstoneCount : 0,
      gemstoneTotalCarat: typeof rawData.gemstoneTotalCarat === 'number' ? rawData.gemstoneTotalCarat : 0,
      complexity: rawData.complexity || Complexity.LOW,
      confidenceScore: typeof rawData.confidenceScore === 'number' ? rawData.confidenceScore : 0,
      reasoning: rawData.reasoning || 'Analysis complete.',
      isFallback: false
    };

    // --- TEMPLATE MATCHING LOGIC (Main Path) ---
    const matchedTemplate = MASTER_TEMPLATES.find(t => {
      return t.category === data.jewelryType && 
             t.subtypeKeywords.some(keyword => data.subtype.toLowerCase().includes(keyword.toLowerCase()));
    });

    if (matchedTemplate && data.confidenceScore > 70) {
      console.log(`Matched Template: ${matchedTemplate.id}`);
      
      // Store original AI values before template override
      data.aiOriginalValues = {
        metalWeightGrams: data.metalWeightGrams,
        gemstoneTotalCarat: data.gemstoneTotalCarat,
        complexity: data.complexity,
        subtype: data.subtype
      };
      
      data.templateId = matchedTemplate.id;
      data.matchedTemplate = matchedTemplate;
      data.subtype = matchedTemplate.description;
      data.metalWeightGrams = matchedTemplate.metalWeight;
      data.complexity = matchedTemplate.complexity;
      data.explicitLaborCost = matchedTemplate.laborCost;
      data.explicitFindingsCost = matchedTemplate.findingsCost;

      if (matchedTemplate.gemstoneCarat && data.gemstoneTotalCarat === 0) {
          data.gemstoneTotalCarat = matchedTemplate.gemstoneCarat;
      }

      data.reasoning = `Matched Template: ${matchedTemplate.id}. Base parameters applied from metadata. ${data.reasoning}`;
    } else {
      data.isFallback = true;
      data.reasoning = `(Fallback Active) Exact template match failed or low confidence. Using AI raw estimation. ${data.reasoning}`;
      
      if (!data.metalWeightGrams) data.metalWeightGrams = 3.0;
      if (!data.gemstoneType) data.gemstoneType = 'Diamond (Lab)';
    }

    return res.status(200).json(data);

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    return res.status(500).json({ error: "Analysis failed. Please try again." });
  }
}
