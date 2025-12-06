export enum JewelryType {
  RING = 'Ring',
  EARRING = 'Earring',
  NECKLACE = 'Necklace',
  BRACELET = 'Bracelet',
  PENDANT = 'Pendant',
  OTHER = 'Other'
}

export enum MetalType {
  GOLD_14K = '14K Gold',
  GOLD_18K = '18K Gold',
  PLATINUM = 'Platinum',
  SILVER = 'Silver'
}

export enum Complexity {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export enum Country {
  US = 'US',
  UK = 'UK',
  INDIA = 'India'
}

export interface InferredParameters {
  jewelryType: JewelryType;
  subtype: string; // e.g., "Halo", "Solitaire"
  templateId?: string; // matches specific business rule template
  metalType: MetalType;
  metalWeightGrams: number;
  gemstoneType: string;
  gemstoneCount: number;
  gemstoneTotalCarat: number;
  complexity: Complexity;
  confidenceScore: number; // 0-100
  reasoning: string;
  isFallback?: boolean;
  
  // Template specific overrides
  explicitLaborCost?: number;
  explicitFindingsCost?: number;
  
  // Matched template details for comparison
  matchedTemplate?: JewelryTemplate;
  
  // Original AI values before template application
  aiOriginalValues?: {
    metalWeightGrams: number;
    gemstoneTotalCarat: number;
    complexity: Complexity;
    subtype: string;
  };
}

export interface PricingConfig {
  country: Country;
  tariffRate: number; // e.g., 1.5 for US
  markupWholesale: number; // e.g., 1.2
  markupRetail: number; // e.g., 2.5
  laborRateLow: number; // 0.10
  laborRateMedium: number; // 0.12
  laborRateHigh: number; // 0.15
}

export interface MarketRates {
  metalPrices: Record<MetalType, number>; // Price per gram
  gemstonePrices: Record<string, number>; // Avg price per carat
}

export interface CostBreakdown {
  metalCost: number;
  stoneCost: number;
  laborCost: number;
  findingsCost: number; // Fixed generic cost
  subtotal: number;
  landedCost: number; // After tariff
  wholesalePrice: number;
  retailPrice: number;
}

export interface JewelryTemplate {
  id: string;
  category: JewelryType;
  subtypeKeywords: string[]; // Keywords to match AI output
  metalWeight: number; // 14K Baseline
  gemstoneCarat?: number;
  findingsCost: number;
  laborCost: number;
  complexity: Complexity;
  description: string;
}
