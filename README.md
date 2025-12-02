# Gemini Jewelry Inference Engine - Next.js

An AI-powered jewelry pricing and inference engine built with Next.js, TypeScript, and Google's Gemini AI.

## Features

- **AI Image Analysis**: Upload jewelry images to automatically detect type, materials, weight, and complexity
- **Template Matching**: Smart template matching system with 20+ pre-defined jewelry templates
- **Real-time Pricing**: Calculate retail and wholesale prices based on current metal rates
- **Multi-country Support**: Country-specific tariff calculations (US, UK, India)
- **Interactive Configuration**: Adjustable markup rates and pricing parameters
- **Cost Breakdown**: Detailed visualization of material, labor, and findings costs

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API (gemini-2.5-flash)
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Google Gemini API Key

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd gemini-jewelry-inference-engine
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory:
```env
API_KEY=your_google_gemini_api_key_here
```

To get a Gemini API key:
- Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
- Create a new API key
- Copy it to your `.env.local` file

### Running the Application

Development mode:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Production build:
```bash
npm run build
npm start
```

## Project Structure

```
├── pages/
│   ├── _app.tsx           # App wrapper with global styles
│   ├── index.tsx          # Main application page
│   └── api/
│       └── analyze.ts     # Server-side API route for Gemini AI
├── components/
│   ├── InferenceForm.tsx  # Parameter inference form
│   └── ResultsPanel.tsx   # Pricing results display
├── services/
│   └── pricingService.ts  # Pricing calculation logic
├── styles/
│   └── globals.css        # Global styles and Tailwind config
├── types.ts               # TypeScript type definitions
├── constants.ts           # Configuration and templates
└── next.config.js         # Next.js configuration
```

## How It Works

1. **Image Upload**: User uploads a jewelry image
2. **AI Analysis**: Image is sent to Gemini API via `/api/analyze` endpoint
3. **Template Matching**: AI-detected parameters are matched against predefined templates
4. **Pricing Calculation**: System calculates costs based on:
   - Metal weight and type
   - Gemstone carat and type
   - Manufacturing complexity
   - Labor and findings
   - Country-specific tariffs
5. **Results Display**: Interactive pricing breakdown with charts

## Configuration

### Pricing Configuration

Edit `constants.ts` to modify:
- Default markup rates (retail/wholesale)
- Labor rate percentages by complexity
- Country tariff multipliers

### Templates

Add or modify jewelry templates in `MASTER_TEMPLATES` array in `constants.ts`. Each template includes:
- Category and subtype keywords
- Baseline metal weight
- Gemstone carat (if applicable)
- Fixed labor and findings costs
- Complexity rating

## API Routes

### POST /api/analyze

Analyzes jewelry images using Gemini AI.

**Request Body:**
```json
{
  "base64Image": "string",
  "mimeType": "string"
}
```

**Response:**
```json
{
  "jewelryType": "Ring",
  "subtype": "Classic Solitaire",
  "metalType": "14K Gold",
  "metalWeightGrams": 2.5,
  "gemstoneType": "Diamond (Lab)",
  "gemstoneTotalCarat": 1.0,
  "complexity": "Low",
  "confidenceScore": 85,
  "templateId": "ring_solitaire_1ct",
  "reasoning": "..."
}
```

## Migration from Vite

This project was originally built with Vite and has been converted to Next.js. Key changes:

- ✅ Converted to Next.js pages router
- ✅ Moved Gemini API calls to server-side API route
- ✅ Added proper environment variable handling
- ✅ Configured Tailwind CSS for Next.js
- ✅ Updated TypeScript configuration
- ✅ Maintained all original features and functionality

## License

This project is private and proprietary.

## Support

For issues or questions, please open an issue in the repository.
