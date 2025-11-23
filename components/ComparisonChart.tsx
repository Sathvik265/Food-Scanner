import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ComparisonMetric } from '../types';

interface ComparisonChartProps {
    metrics: ComparisonMetric[];
    productName: string;
    alternativeName: string;
}

export const ComparisonChart: React.FC<ComparisonChartProps> = ({ metrics, productName, alternativeName }) => {
    const data = metrics.map(m => ({
        name: m.name,
        [productName]: m.currentValue,
        [alternativeName]: m.alternativeValue,
        unit: m.unit
    }));

    return (
        <div className="w-full h-64 bg-white p-4 rounded-xl shadow-inner">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    margin={{
                        top: 20,
                        right: 30,
                        left: 20,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{fontSize: 12}} />
                    <YAxis />
                    <Tooltip 
                        cursor={{fill: 'transparent'}}
                        contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                    />
                    <Bar dataKey={productName} fill="#ef4444" radius={[4, 4, 0, 0]} name="Current" />
                    <Bar dataKey={alternativeName} fill="#22c55e" radius={[4, 4, 0, 0]} name="Better Option" />
                </BarChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2 text-xs font-medium">
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-red-500 rounded-sm"></div>
                    <span>{productName}</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
                    <span>{alternativeName}</span>
                </div>
            </div>
        </div>
    );
};
