import React, { useState, useEffect, useRef } from 'react';
import { Upload, Settings, Info, Camera } from 'lucide-react';
import { InferredParameters, PricingConfig, CostBreakdown, Country } from '../types';
import { DEFAULT_CONFIG, BLANK_INFERENCE, MOCK_MARKET_RATES } from '../constants';
import { calculatePricing } from '../services/pricingService';
import InferenceForm from '../components/InferenceForm';
import ResultsPanel from '../components/ResultsPanel';

const Home: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const [inferredData, setInferredData] = useState<InferredParameters>(BLANK_INFERENCE);
  const [config, setConfig] = useState<PricingConfig>(DEFAULT_CONFIG);
  const [breakdown, setBreakdown] = useState<CostBreakdown | null>(null);
  const [showConfig, setShowConfig] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Recalculate prices whenever inferred data or config changes
  useEffect(() => {
    const results = calculatePricing(inferredData, MOCK_MARKET_RATES, config);
    setBreakdown(results);
  }, [inferredData, config]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      const objectUrl = URL.createObjectURL(selectedFile);
      setPreviewUrl(objectUrl);

      // Convert to Base64 for API (without compression)
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = (reader.result as string).split(',')[1];
        await analyze(base64String, selectedFile.type);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const analyze = async (base64: string, mimeType: string) => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ base64Image: base64, mimeType }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Analysis failed');
      }

      const result = await response.json();
      setInferredData(result);
    } catch (error) {
      console.error("Analysis error", error);
      alert("Failed to analyze image. Please try again or check API Key.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans pb-10">
      
      {/* Navbar */}
      <nav className="bg-white border-b border-stone-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-stone-900 rounded-full flex items-center justify-center text-gold-400">
                <Camera size={18} />
              </div>
              <span className="font-serif font-bold text-xl tracking-tight">Gemini<span className="text-gold-600">Jewel</span>AI</span>
            </div>
            <div className="flex items-center gap-4">
               <div className="hidden md:flex flex-col items-end mr-4">
                 <span className="text-[10px] text-stone-400 uppercase tracking-widest">Live Metals</span>
                 <span className="text-xs font-medium text-stone-700">Gold: $2,500/oz • Plat: $980/oz</span>
               </div>
               <button 
                onClick={() => setShowConfig(!showConfig)}
                className="p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors"
               >
                 <Settings size={20} />
               </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Configuration Panel (Toggleable) */}
      {showConfig && (
        <div className="bg-stone-100 border-b border-stone-200 py-4">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1">Target Country</label>
                    <select 
                        value={config.country}
                        onChange={(e) => setConfig({...config, country: e.target.value as Country})}
                        className="w-full text-sm p-2 rounded border border-stone-300"
                    >
                        {Object.values(Country).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1">Retail Markup (x)</label>
                    <input 
                        type="number" 
                        step="0.1"
                        value={config.markupRetail}
                        onChange={(e) => setConfig({...config, markupRetail: parseFloat(e.target.value)})}
                        className="w-full text-sm p-2 rounded border border-stone-300"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-stone-500 mb-1">Wholesale Markup (x)</label>
                    <input 
                        type="number" 
                        step="0.1"
                        value={config.markupWholesale}
                        onChange={(e) => setConfig({...config, markupWholesale: parseFloat(e.target.value)})}
                        className="w-full text-sm p-2 rounded border border-stone-300"
                    />
                </div>
                <div className="flex items-center text-xs text-stone-500 italic">
                    <Info size={14} className="mr-2" />
                    Updates apply instantly to all active quotes.
                </div>
            </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-140px)]">
            
            {/* Left Column: Input & Inference (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-6 h-full overflow-hidden">
                
                {/* Image Upload Area */}
                <div 
                    onClick={() => fileInputRef.current?.click()}
                    className={`
                        relative flex-shrink-0 bg-white rounded-xl border-2 border-dashed transition-all cursor-pointer overflow-hidden group
                        ${previewUrl ? 'border-gold-300 h-64' : 'border-stone-300 hover:border-gold-400 h-48 flex items-center justify-center'}
                    `}
                >
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        accept="image/*" 
                        className="hidden" 
                    />
                    
                    {previewUrl ? (
                        <>
                            <img src={previewUrl} alt="Upload" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-medium">
                                Change Image
                            </div>
                        </>
                    ) : (
                        <div className="text-center p-6">
                            <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-3 text-stone-400">
                                <Upload size={24} />
                            </div>
                            <p className="text-sm font-medium text-stone-600">Click to upload jewelry image</p>
                            <p className="text-xs text-stone-400 mt-1">Supports JPG, PNG</p>
                        </div>
                    )}
                </div>

                {/* Inference Form */}
                <div className="flex-1 min-h-0">
                    <InferenceForm 
                        data={inferredData} 
                        onUpdate={setInferredData}
                        isAnalyzing={isAnalyzing} 
                    />
                </div>
            </div>

            {/* Right Column: Results & Analytics (8 cols) */}
            <div className="lg:col-span-8 h-full">
                {breakdown ? (
                    <ResultsPanel 
                        breakdown={breakdown} 
                        currency="USD" 
                        country={config.country}
                        inferredData={inferredData}
                    />
                ) : (
                    <div className="bg-white rounded-xl shadow-sm border border-stone-200 h-full flex flex-col items-center justify-center text-center p-10 opacity-50">
                        <div className="max-w-md">
                            <h3 className="text-2xl font-serif text-stone-400 mb-4">Ready to Quote</h3>
                            <p className="text-stone-400">Upload an image to start the parameter inference engine. The AI will detect materials, weight, and complexity to generate a live quote.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>

      </main>
    </div>
  );
};

export default Home;
