import { Country, JewelryType, MetalType, PricingConfig, MarketRates, Complexity, JewelryTemplate } from './types';

export const DEFAULT_CONFIG: PricingConfig = {
  country: Country.US,
  tariffRate: 1.50, // 50% tariff + base
  markupWholesale: 1.3,
  markupRetail: 2.8,
  laborRateLow: 0.10, // 10% of metal
  laborRateMedium: 0.125,
  laborRateHigh: 0.15, // 15% of metal
};

export const MOCK_MARKET_RATES: MarketRates = {
  metalPrices: {
    [MetalType.GOLD_14K]: 45.50,
    [MetalType.GOLD_18K]: 58.20,
    [MetalType.PLATINUM]: 32.10,
    [MetalType.SILVER]: 0.85,
  },
  gemstonePrices: {
    'Diamond (Natural)': 2500,
    'Diamond (Lab)': 600,
    'Sapphire': 800,
    'Ruby': 1200,
    'Emerald': 1000,
    'Generic': 100,
  }
};

export const DEFAULT_INFERENCE: any = {
  jewelryType: JewelryType.RING,
  subtype: 'Solitaire',
  metalType: MetalType.GOLD_14K,
  metalWeightGrams: 4.5,
  gemstoneType: 'Diamond (Lab)',
  gemstoneCount: 1,
  gemstoneTotalCarat: 1.0,
  complexity: Complexity.MEDIUM,
  confidenceScore: 0,
  reasoning: 'Awaiting image upload...'
};

export const BLANK_INFERENCE: any = {
  jewelryType: JewelryType.RING,
  subtype: '',
  metalType: MetalType.GOLD_14K,
  metalWeightGrams: 0,
  gemstoneType: '',
  gemstoneCount: 0,
  gemstoneTotalCarat: 0,
  complexity: Complexity.LOW,
  confidenceScore: 0,
  reasoning: 'Awaiting image upload...'
};

// Data derived from user provided tables
export const MASTER_TEMPLATES: JewelryTemplate[] = [
  // Rings
  { id: 'ring_halo_1ct', category: JewelryType.RING, subtypeKeywords: ['halo'], metalWeight: 3.8, gemstoneCarat: 1.3, findingsCost: 15, laborCost: 45, complexity: Complexity.MEDIUM, description: 'Halo 1ct Center' },
  { id: 'ring_solitaire_1ct', category: JewelryType.RING, subtypeKeywords: ['solitaire', 'classic', 'single stone'], metalWeight: 2.5, gemstoneCarat: 1.0, findingsCost: 10, laborCost: 35, complexity: Complexity.LOW, description: 'Classic Solitaire' },
  { id: 'ring_three_stone', category: JewelryType.RING, subtypeKeywords: ['three stone', 'trilogy', '3 stone'], metalWeight: 4.5, gemstoneCarat: 1.5, findingsCost: 15, laborCost: 50, complexity: Complexity.MEDIUM, description: 'Three-Stone Design' },
  { id: 'ring_eternity_full', category: JewelryType.RING, subtypeKeywords: ['eternity full', 'full eternity', 'infinity'], metalWeight: 5.5, gemstoneCarat: 2.0, findingsCost: 15, laborCost: 55, complexity: Complexity.HIGH, description: 'Full Eternity Band' },
  { id: 'ring_eternity_half', category: JewelryType.RING, subtypeKeywords: ['eternity half', 'half eternity', 'wedding band'], metalWeight: 3.8, gemstoneCarat: 1.0, findingsCost: 10, laborCost: 40, complexity: Complexity.MEDIUM, description: 'Half Eternity Band' },
  { id: 'ring_statement', category: JewelryType.RING, subtypeKeywords: ['statement', 'cocktail', 'wide', 'sculptural'], metalWeight: 8.0, gemstoneCarat: 2.5, findingsCost: 25, laborCost: 65, complexity: Complexity.HIGH, description: 'Statement/Cocktail Ring' },
  { id: 'ring_signet', category: JewelryType.RING, subtypeKeywords: ['signet', 'mens ring', 'seal'], metalWeight: 9.0, gemstoneCarat: 0, findingsCost: 10, laborCost: 40, complexity: Complexity.MEDIUM, description: 'Signet Ring' },
  { id: 'ring_cluster', category: JewelryType.RING, subtypeKeywords: ['cluster', 'floral'], metalWeight: 4.0, gemstoneCarat: 1.5, findingsCost: 15, laborCost: 50, complexity: Complexity.MEDIUM, description: 'Cluster Ring' },
  
  // Earrings
  { id: 'earring_stud', category: JewelryType.EARRING, subtypeKeywords: ['stud', 'studs', 'button'], metalWeight: 1.8, gemstoneCarat: 0.5, findingsCost: 10, laborCost: 35, complexity: Complexity.LOW, description: 'Simple Stud Pair' },
  { id: 'earring_halo_stud', category: JewelryType.EARRING, subtypeKeywords: ['halo stud', 'halo studs'], metalWeight: 2.5, gemstoneCarat: 1.0, findingsCost: 12, laborCost: 40, complexity: Complexity.MEDIUM, description: 'Halo Stud Pair' },
  { id: 'earring_dangler_s', category: JewelryType.EARRING, subtypeKeywords: ['dangler', 'drop', 'hanging'], metalWeight: 2.8, gemstoneCarat: 0.8, findingsCost: 15, laborCost: 45, complexity: Complexity.MEDIUM, description: 'Small Dangler' },
  { id: 'earring_statement', category: JewelryType.EARRING, subtypeKeywords: ['statement earring', 'chandelier', 'long'], metalWeight: 7.0, gemstoneCarat: 2.5, findingsCost: 25, laborCost: 65, complexity: Complexity.HIGH, description: 'Statement Pair' },
  { id: 'earring_hoop', category: JewelryType.EARRING, subtypeKeywords: ['hoop', 'hoops', 'loop'], metalWeight: 3.8, gemstoneCarat: 0, findingsCost: 10, laborCost: 40, complexity: Complexity.MEDIUM, description: 'Hoop Pair' },
  
  // Necklaces/Pendants
  { id: 'pendant_solitaire', category: JewelryType.NECKLACE, subtypeKeywords: ['pendant', 'charm', 'solitaire pendant'], metalWeight: 2.0, gemstoneCarat: 0.5, findingsCost: 10, laborCost: 35, complexity: Complexity.LOW, description: 'Small Pendant' },
  { id: 'necklace_tennis', category: JewelryType.NECKLACE, subtypeKeywords: ['tennis necklace', 'riviere'], metalWeight: 16.0, gemstoneCarat: 4.0, findingsCost: 40, laborCost: 80, complexity: Complexity.HIGH, description: 'Tennis Necklace' },
  { id: 'chain_fine', category: JewelryType.NECKLACE, subtypeKeywords: ['chain', 'cable', 'box chain'], metalWeight: 4.5, gemstoneCarat: 0, findingsCost: 10, laborCost: 30, complexity: Complexity.LOW, description: 'Fine Chain' },
  { id: 'necklace_locket', category: JewelryType.NECKLACE, subtypeKeywords: ['locket', 'photo'], metalWeight: 10.0, gemstoneCarat: 0, findingsCost: 15, laborCost: 50, complexity: Complexity.HIGH, description: 'Locket' },

  // Bracelets
  { id: 'bracelet_chain', category: JewelryType.BRACELET, subtypeKeywords: ['chain bracelet', 'link'], metalWeight: 5.5, gemstoneCarat: 0, findingsCost: 10, laborCost: 35, complexity: Complexity.LOW, description: 'Chain Bracelet' },
  { id: 'bracelet_tennis', category: JewelryType.BRACELET, subtypeKeywords: ['tennis bracelet', 'line bracelet'], metalWeight: 9.0, gemstoneCarat: 2.0, findingsCost: 25, laborCost: 60, complexity: Complexity.HIGH, description: 'Tennis Bracelet' },
  { id: 'bracelet_bangle', category: JewelryType.BRACELET, subtypeKeywords: ['bangle', 'solid'], metalWeight: 11.0, gemstoneCarat: 0, findingsCost: 15, laborCost: 40, complexity: Complexity.LOW, description: 'Medium Bangle' },
  { id: 'bracelet_cuff', category: JewelryType.BRACELET, subtypeKeywords: ['cuff', 'open'], metalWeight: 14.0, gemstoneCarat: 0, findingsCost: 15, laborCost: 45, complexity: Complexity.MEDIUM, description: 'Open Cuff' }
];
