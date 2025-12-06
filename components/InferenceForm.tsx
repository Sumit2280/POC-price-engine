import React from 'react';
import { InferredParameters, JewelryType, MetalType, Complexity } from '../types';
import { CheckCircle, AlertTriangle, RefreshCw, Database, Tag, Upload } from 'lucide-react';

interface Props {
  data: InferredParameters;
  onUpdate: (data: InferredParameters) => void;
  isAnalyzing: boolean;
}

const InferenceForm: React.FC<Props> = ({ data, onUpdate, isAnalyzing }) => {
  const handleChange = (field: keyof InferredParameters, value: any) => {
    onUpdate({ ...data, [field]: value });
  };

  const confidenceColor = 
    data.confidenceScore > 80 ? 'text-green-600' :
    data.confidenceScore > 50 ? 'text-yellow-600' : 
    'text-red-600';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 h-full flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-xl font-serif font-semibold text-stone-900">Inferred Parameters</h2>
          <p className="text-xs text-stone-500 mt-1">AI Analysis & Template Matching</p>
        </div>
        <div className="flex flex-col items-end">
             {data && data.confidenceScore > 0 && (
                <div className={`flex items-center gap-1.5 font-medium ${confidenceColor}`}>
                    {data.confidenceScore > 70 ? <CheckCircle size={16} /> : <AlertTriangle size={16} />}
                    <span>{data.confidenceScore}% Confidence</span>
                </div>
             )}
             {data && data.isFallback ? (
                 <span className="text-[10px] uppercase tracking-wider text-stone-500 bg-stone-100 px-2 py-0.5 rounded mt-1 border border-stone-200">Fallback Mode</span>
             ) : data && data.templateId ? (
                 <span className="text-[10px] uppercase tracking-wider text-white bg-gold-600 px-2 py-0.5 rounded mt-1 shadow-sm">Template Matched</span>
             ) : null}
        </div>
      </div>

      {isAnalyzing ? (
        <div className="flex-1 flex flex-col items-center justify-center space-y-4 opacity-70">
            <RefreshCw className="animate-spin text-gold-600" size={32} />
            <p className="text-stone-500 animate-pulse">Analyzing geometry and matching templates...</p>
        </div>
      ) : (
        <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            
            {/* Template ID Detection Display */}
            <div className={`p-3 rounded-lg border text-sm ${data.templateId ? 'bg-gold-50 border-gold-200' : 'bg-stone-50 border-stone-200'}`}>
                <div className="flex items-center gap-2 mb-1">
                    {data.templateId ? <Database size={14} className="text-gold-700"/> : <Tag size={14} className="text-stone-400"/> }
                    <span className="text-xs font-bold uppercase tracking-wide text-stone-500">
                        {data.templateId ? 'Matched Template' : 'Identification'}
                    </span>
                </div>
                <div className="flex justify-between items-center">
                    <span className={`font-semibold ${data.templateId ? 'text-gold-900' : 'text-stone-700'}`}>
                        {data.templateId || 'Custom / Fallback'}
                    </span>
                    {data.subtype && (
                        <span className="text-xs text-stone-500 px-2 py-0.5 bg-white rounded border border-stone-200">
                            {data.subtype}
                        </span>
                    )}
                </div>
            </div>

            {/* Category */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Category</label>
                    <select 
                        value={data.jewelryType}
                        onChange={(e) => handleChange('jewelryType', e.target.value)}
                        className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-gold-400 focus:border-gold-400 outline-none transition-all"
                    >
                        {Object.values(JewelryType).map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                </div>
                 <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Subtype</label>
                    <input 
                        type="text"
                        value={data.subtype || ''}
                        onChange={(e) => handleChange('subtype', e.target.value)}
                        className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-gold-400 outline-none"
                    />
                </div>
            </div>

            {/* Metal */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Metal Type</label>
                    <select 
                        value={data.metalType}
                        onChange={(e) => handleChange('metalType', e.target.value)}
                        className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-gold-400 outline-none"
                    >
                        {Object.values(MetalType).map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">Weight (g)</label>
                    <input 
                        type="number" 
                        step="0.1"
                        value={data.metalWeightGrams}
                        onChange={(e) => handleChange('metalWeightGrams', parseFloat(e.target.value))}
                        className={`w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-gold-400 outline-none ${data.templateId ? 'bg-green-50 border-green-200 text-green-800 font-medium' : 'bg-stone-50 border-stone-200'}`}
                    />
                </div>
            </div>

            {/* Stones */}
            <div className="p-4 bg-stone-50 rounded-lg border border-stone-100">
                <h3 className="text-sm font-semibold text-stone-700 mb-3 flex items-center gap-2">
                    Gemstone Data
                    <span className="text-[10px] font-normal text-stone-400 bg-white px-1.5 rounded border">Inferred</span>
                </h3>
                <div className="space-y-3">
                    <div>
                        <label className="block text-xs text-stone-500 mb-1">Stone Type</label>
                        <input 
                            type="text" 
                            value={data.gemstoneType}
                            onChange={(e) => handleChange('gemstoneType', e.target.value)}
                            className="w-full p-2 bg-white border border-stone-200 rounded text-sm" 
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                         <div>
                            <label className="block text-xs text-stone-500 mb-1">Total Carat</label>
                            <input 
                                type="number" 
                                step="0.01"
                                value={data.gemstoneTotalCarat}
                                onChange={(e) => handleChange('gemstoneTotalCarat', parseFloat(e.target.value))}
                                className="w-full p-2 bg-white border border-stone-200 rounded text-sm" 
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-stone-500 mb-1">Count</label>
                            <input 
                                type="number" 
                                value={data.gemstoneCount}
                                onChange={(e) => handleChange('gemstoneCount', parseInt(e.target.value))}
                                className="w-full p-2 bg-white border border-stone-200 rounded text-sm" 
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Complexity */}
            <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">Manufacturing Complexity</label>
                <div className="flex gap-2">
                    {Object.values(Complexity).map(c => (
                        <button
                            key={c}
                            onClick={() => handleChange('complexity', c)}
                            className={`flex-1 py-2 text-sm rounded-md border transition-all ${
                                data.complexity === c 
                                ? 'bg-stone-800 text-white border-stone-800' 
                                : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                            }`}
                        >
                            {c}
                        </button>
                    ))}
                </div>
                <p className="text-xs text-stone-400 mt-2 italic">
                    {data.complexity === Complexity.LOW ? 'Simple bands, minimal setting.' :
                     data.complexity === Complexity.MEDIUM ? 'Standard prong settings, moderate detail.' :
                     'Pave settings, complex filigree, multi-stone.'}
                </p>
                {data.explicitLaborCost ? (
                    <p className="text-[10px] text-green-600 mt-1 font-medium">Fixed labor cost applied from template: ${data.explicitLaborCost}</p>
                ) : null}
            </div>

            {/* Reasoning */}
            <div className="mt-4 pt-4 border-t border-stone-100">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">System Logic</label>
                <p className="text-sm text-stone-600 leading-relaxed bg-stone-50 p-3 rounded-lg italic border border-stone-100">
                    "{data.reasoning}"
                </p>
            </div>
        </div>
      )}
    </div>
  );
};

export default InferenceForm;
