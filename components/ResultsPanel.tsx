import React from 'react';
import { CostBreakdown, Country, InferredParameters } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { DollarSign, TrendingUp, Globe, Box } from 'lucide-react';

interface Props {
  breakdown: CostBreakdown;
  currency: string;
  country: Country;
  inferredData?: InferredParameters;
}

const ResultsPanel: React.FC<Props> = ({ breakdown, currency, country, inferredData }) => {
  
  const chartData = [
    { name: 'Metal', value: breakdown.metalCost, color: '#d1a06d' }, // Gold-400
    { name: 'Stones', value: breakdown.stoneCost, color: '#60a5fa' }, // Blue-400
    { name: 'Labor', value: breakdown.laborCost, color: '#9ca3af' },  // Gray-400
    { name: 'Findings', value: breakdown.findingsCost, color: '#f87171' } // Red-400
  ];

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 flex flex-col h-full overflow-y-auto">
        <h2 className="text-xl font-serif font-semibold text-stone-900 mb-6">Quote Generation</h2>

        {/* Parameter Comparison Table */}
        {inferredData && (
          <div className="mb-6 border border-stone-200 rounded-lg overflow-hidden">
            <div className="bg-stone-100 px-4 py-2 border-b border-stone-200">
              <h3 className="text-sm font-semibold text-stone-700">Parameter Comparison Table</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-stone-50">
                  <tr>
                    <th className="px-4 py-2 text-left font-semibold text-stone-600 border-b border-stone-200">Parameter</th>
                    <th className="px-4 py-2 text-left font-semibold text-stone-600 border-b border-stone-200">AI Inferred Value</th>
                    <th className="px-4 py-2 text-left font-semibold text-stone-600 border-b border-stone-200">Template Value</th>
                    <th className="px-4 py-2 text-left font-semibold text-stone-600 border-b border-stone-200">Final Value Used</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-stone-100">
                    <td className="px-4 py-2 text-stone-600 font-medium">Jewelry Type</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.jewelryType}</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.matchedTemplate?.category || '-'}</td>
                    <td className="px-4 py-2 text-stone-900 font-semibold">{inferredData.jewelryType}</td>
                  </tr>
                  <tr className="border-b border-stone-100 bg-stone-50/50">
                    <td className="px-4 py-2 text-stone-600 font-medium">Subtype</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.aiOriginalValues?.subtype || inferredData.subtype}</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.matchedTemplate?.description || '-'}</td>
                    <td className="px-4 py-2 text-stone-900 font-semibold">{inferredData.subtype}</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="px-4 py-2 text-stone-600 font-medium">Template ID</td>
                    <td className="px-4 py-2 text-stone-400">-</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.matchedTemplate?.id || '-'}</td>
                    <td className="px-4 py-2 text-stone-900 font-semibold">{inferredData.templateId || '-'}</td>
                  </tr>
                  <tr className="border-b border-stone-100 bg-stone-50/50">
                    <td className="px-4 py-2 text-stone-600 font-medium">Metal Type</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.metalType}</td>
                    <td className="px-4 py-2 text-stone-400">-</td>
                    <td className="px-4 py-2 text-stone-900 font-semibold">{inferredData.metalType}</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="px-4 py-2 text-stone-600 font-medium">Metal Weight (g)</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.aiOriginalValues?.metalWeightGrams.toFixed(2) || inferredData.metalWeightGrams.toFixed(2)}</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.matchedTemplate?.metalWeight.toFixed(2) || '-'}</td>
                    <td className="px-4 py-2 text-stone-900 font-semibold">{inferredData.metalWeightGrams.toFixed(2)}</td>
                  </tr>
                  <tr className="border-b border-stone-100 bg-stone-50/50">
                    <td className="px-4 py-2 text-stone-600 font-medium">Gemstone Type</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.gemstoneType}</td>
                    <td className="px-4 py-2 text-stone-400">-</td>
                    <td className="px-4 py-2 text-stone-900 font-semibold">{inferredData.gemstoneType}</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="px-4 py-2 text-stone-600 font-medium">Gemstone Count</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.gemstoneCount}</td>
                    <td className="px-4 py-2 text-stone-400">-</td>
                    <td className="px-4 py-2 text-stone-900 font-semibold">{inferredData.gemstoneCount}</td>
                  </tr>
                  <tr className="border-b border-stone-100 bg-stone-50/50">
                    <td className="px-4 py-2 text-stone-600 font-medium">Total Carat Weight</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.aiOriginalValues?.gemstoneTotalCarat.toFixed(2) || inferredData.gemstoneTotalCarat.toFixed(2)}</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.matchedTemplate?.gemstoneCarat ? inferredData.matchedTemplate.gemstoneCarat.toFixed(2) : '-'}</td>
                    <td className="px-4 py-2 text-stone-900 font-semibold">{inferredData.gemstoneTotalCarat.toFixed(2)}</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="px-4 py-2 text-stone-600 font-medium">Complexity</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.aiOriginalValues?.complexity || inferredData.complexity}</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.matchedTemplate?.complexity || '-'}</td>
                    <td className="px-4 py-2 text-stone-900 font-semibold">{inferredData.complexity}</td>
                  </tr>
                  <tr className="border-b border-stone-100 bg-stone-50/50">
                    <td className="px-4 py-2 text-stone-600 font-medium">Labor Cost ($)</td>
                    <td className="px-4 py-2 text-stone-400">-</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.matchedTemplate ? formatCurrency(inferredData.matchedTemplate.laborCost) : '-'}</td>
                    <td className="px-4 py-2 text-stone-900 font-semibold">{formatCurrency(breakdown.laborCost)}</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="px-4 py-2 text-stone-600 font-medium">Findings Cost ($)</td>
                    <td className="px-4 py-2 text-stone-400">-</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.matchedTemplate ? formatCurrency(inferredData.matchedTemplate.findingsCost) : '-'}</td>
                    <td className="px-4 py-2 text-stone-900 font-semibold">{formatCurrency(breakdown.findingsCost)}</td>
                  </tr>
                  <tr className="border-b border-stone-100 bg-stone-50/50">
                    <td className="px-4 py-2 text-stone-600 font-medium">Confidence Score</td>
                    <td className="px-4 py-2 text-stone-800">{inferredData.confidenceScore}%</td>
                    <td className="px-4 py-2 text-stone-400">-</td>
                    <td className="px-4 py-2 text-stone-900 font-semibold">{inferredData.confidenceScore}%</td>
                  </tr>
                  <tr className={inferredData.isFallback ? 'bg-yellow-50' : ''}>
                    <td className="px-4 py-2 text-stone-600 font-medium">Mode</td>
                    <td className="px-4 py-2 text-stone-800" colSpan={2}>
                      {inferredData.isFallback ? (
                        <span className="text-yellow-700 font-medium">⚠ Fallback Mode</span>
                      ) : (
                        <span className="text-green-700 font-medium">✓ Template Matched</span>
                      )}
                    </td>
                    <td className="px-4 py-2 text-stone-900 font-semibold">
                      {inferredData.isFallback ? 'AI Estimation' : 'Template Applied'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Big Numbers */}
        <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 bg-stone-900 text-gold-50 rounded-xl shadow-lg relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                    <DollarSign size={64} />
                </div>
                <p className="text-stone-400 text-xs font-medium uppercase tracking-wider mb-1">Retail Price</p>
                <h3 className="text-3xl font-bold font-serif">{formatCurrency(breakdown.retailPrice)}</h3>
                <p className="text-[10px] text-stone-500 mt-2">MSRP Recommendation</p>
            </div>

            <div className="p-4 bg-white border border-stone-200 rounded-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 text-stone-900">
                    <Box size={64} />
                </div>
                <p className="text-stone-500 text-xs font-medium uppercase tracking-wider mb-1">Wholesale / B2B</p>
                <h3 className="text-3xl font-bold font-serif text-stone-800">{formatCurrency(breakdown.wholesalePrice)}</h3>
                <div className="flex items-center gap-1 mt-2 text-[10px] text-green-600 font-medium">
                    <TrendingUp size={12} />
                    <span>Based on current spot prices</span>
                </div>
            </div>
        </div>

        {/* Breakdown Section */}
        <div className="flex-1 min-h-[250px] flex flex-col md:flex-row gap-6">
            
            {/* Chart */}
            <div className="flex-1 relative">
                <h4 className="text-sm font-semibold text-stone-700 mb-2">Cost Distribution</h4>
                <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                innerRadius={50}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                ))}
                            </Pie>
                            <Tooltip 
                                formatter={(value: number) => formatCurrency(value)}
                                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e7e5e4', fontSize: '12px' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Detailed Table */}
            <div className="flex-1 space-y-3 justify-center flex flex-col">
                {chartData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between text-sm border-b border-stone-100 pb-2 last:border-0">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                            <span className="text-stone-600">{item.name}</span>
                        </div>
                        <span className="font-medium text-stone-900">{formatCurrency(item.value)}</span>
                    </div>
                ))}
                
                <div className="mt-4 p-3 bg-stone-50 rounded-lg border border-stone-200">
                    <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                        <span className="flex items-center gap-1"><Globe size={10} /> Tariff ({country})</span>
                        <span>Included</span>
                    </div>
                    <div className="flex items-center justify-between text-sm font-bold text-stone-800">
                        <span>Landed Cost</span>
                        <span>{formatCurrency(breakdown.landedCost)}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default ResultsPanel;
