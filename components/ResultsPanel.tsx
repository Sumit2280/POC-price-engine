import React from 'react';
import { CostBreakdown, Country } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { DollarSign, TrendingUp, Globe, Box } from 'lucide-react';

interface Props {
  breakdown: CostBreakdown;
  currency: string;
  country: Country;
}

const ResultsPanel: React.FC<Props> = ({ breakdown, currency, country }) => {
  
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
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 flex flex-col h-full">
        <h2 className="text-xl font-serif font-semibold text-stone-900 mb-6">Quote Generation</h2>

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
