import { CostBreakdown, InferredParameters, MarketRates, PricingConfig, Complexity } from "../types";

export const calculatePricing = (
  params: InferredParameters,
  rates: MarketRates,
  config: PricingConfig
): CostBreakdown => {
  
  // 1. Metal Cost
  const metalPricePerGram = rates.metalPrices[params.metalType] || 45.00; // Default fallback
  const metalCost = (params.metalWeightGrams || 0) * metalPricePerGram;

  // 2. Stone Cost
  // Simple heuristic mapping for stone prices based on name detection
  let pricePerCarat = rates.gemstonePrices['Generic'] || 100;
  
  // Safe string handling
  const stoneName = params.gemstoneType || '';
  const stoneNameLower = stoneName.toLowerCase();
  
  if (stoneNameLower.includes('diamond')) {
    pricePerCarat = stoneNameLower.includes('lab') ? (rates.gemstonePrices['Diamond (Lab)'] || 600) : (rates.gemstonePrices['Diamond (Natural)'] || 2500);
  } else if (stoneNameLower.includes('sapphire')) {
    pricePerCarat = rates.gemstonePrices['Sapphire'] || 800;
  } else if (stoneNameLower.includes('ruby')) {
    pricePerCarat = rates.gemstonePrices['Ruby'] || 1200;
  } else if (stoneNameLower.includes('emerald')) {
    pricePerCarat = rates.gemstonePrices['Emerald'] || 1000;
  }

  const stoneCost = (params.gemstoneTotalCarat || 0) * pricePerCarat;

  // 3. Labor Cost 
  // Priority: Explicit Template Cost > Calculation
  let laborCost = 0;

  if (params.explicitLaborCost !== undefined) {
    laborCost = params.explicitLaborCost;
  } else {
    // Business Rule: Low = 10%, Medium = 12.5%, High = 15% 
    let laborFactor = config.laborRateLow;
    if (params.complexity === Complexity.MEDIUM) laborFactor = config.laborRateMedium;
    if (params.complexity === Complexity.HIGH) laborFactor = config.laborRateHigh;

    // Ensure minimum labor cost
    const baseLabor = 30; 
    laborCost = Math.max(baseLabor, metalCost * laborFactor);
  }

  // 4. Findings Cost
  // Priority: Explicit Template Cost > Calculation
  let findingsCost = 0;

  if (params.explicitFindingsCost !== undefined) {
      findingsCost = params.explicitFindingsCost;
  } else {
      // Fallback defaults
      findingsCost = 10;
      if (params.jewelryType === 'Earring') findingsCost = 15;
      if (params.jewelryType === 'Necklace') findingsCost = 25;
  }

  // 5. Totals
  const subtotal = metalCost + stoneCost + laborCost + findingsCost;
  
  // Tariff Application
  // Business Rule: US = 1.5, others = 1.0 (defaults from prompt)
  // Logic: "US tariff = 50% (price x 1.5)"
  const tariffMultiplier = config.country === 'US' ? 1.50 : 1.00; 
  const landedCost = subtotal * tariffMultiplier;

  // 6. Final Prices
  const wholesalePrice = landedCost * config.markupWholesale;
  const retailPrice = landedCost * config.markupRetail;

  return {
    metalCost,
    stoneCost,
    laborCost,
    findingsCost,
    subtotal,
    landedCost,
    wholesalePrice,
    retailPrice
  };
};