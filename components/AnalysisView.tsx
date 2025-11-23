
import React, { useState } from 'react';
import { AnalysisResult, AlternativeProduct, PredefinedProduct, ProductTexture, ProductType } from '../types';
import { ComparisonChart } from './ComparisonChart';
import { AlertTriangle, X, ThumbsUp, DollarSign, Heart, ArrowRight } from 'lucide-react';
import { ChipAnalysisCard } from './ChipAnalysisCard';

interface AnalysisViewProps {
    analysis: AnalysisResult;
    product?: PredefinedProduct; 
    onClose: () => void;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ analysis, product, onClose }) => {
    const [activeTab, setActiveTab] = useState<'health' | 'taste' | 'price'>('health');
    const [selectedAlternative, setSelectedAlternative] = useState<AlternativeProduct | null>(null);

    const themeColor = product?.color || '#3b82f6';
    const textureType = product?.texture || ProductTexture.CARDBOARD;
    const isPacket = product?.type === ProductType.PACKET;
    
    // Determine text contrast
    const getContrastText = (hex: string) => {
        const r = parseInt(hex.substr(1, 2), 16);
        const g = parseInt(hex.substr(3, 2), 16);
        const b = parseInt(hex.substr(5, 2), 16);
        return (r * 0.299 + g * 0.587 + b * 0.114) > 150 ? 'text-gray-900' : 'text-white';
    };
    const textColor = getContrastText(themeColor);

    // Dynamic Texture Styles
    const getTextureStyles = () => {
        switch (textureType) {
            case ProductTexture.FOIL:
                return {
                    bg: `bg-gradient-to-br from-gray-100/20 to-gray-900/10`,
                    container: {
                        backgroundImage: `repeating-linear-gradient(120deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.3) 15%, rgba(255,255,255,0.1) 30%), linear-gradient(${themeColor}, ${themeColor})`,
                        backgroundBlendMode: 'overlay'
                    },
                    button: 'bg-gradient-to-b from-white/40 to-white/10 border-t border-white/50 shadow-lg backdrop-blur-sm',
                    card: 'bg-gradient-to-br from-white/90 via-gray-50/90 to-gray-100/90 shadow-[inset_0_0_20px_rgba(0,0,0,0.05)]'
                };
            case ProductTexture.LIQUID:
                return {
                    bg: `bg-gradient-to-b from-transparent to-black/10`,
                    container: {
                        background: `linear-gradient(180deg, ${themeColor}ee 0%, ${themeColor} 100%)`,
                        boxShadow: 'inset 0 0 50px rgba(0,0,0,0.2)'
                    },
                    button: 'bg-white/20 border border-white/30 shadow-[0_4px_15px_rgba(0,0,0,0.1)] backdrop-blur-md rounded-full',
                    card: 'bg-white/40 backdrop-blur-xl border border-white/40 shadow-xl'
                };
            case ProductTexture.CREAMY:
                return {
                    bg: `bg-white/5`,
                    container: {
                        backgroundColor: themeColor,
                        backgroundImage: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4), transparent 40%)'
                    },
                    button: 'bg-gradient-to-b from-white to-gray-100 shadow-[0_2px_4px_rgba(0,0,0,0.1),inset_0_-2px_4px_rgba(0,0,0,0.05)] border-b-2 border-gray-200 text-gray-800',
                    card: 'bg-[#fffbf0] shadow-lg border-none rounded-3xl'
                };
            case ProductTexture.GRAINY:
                return {
                    bg: `bg-black/5`,
                    container: {
                        backgroundColor: themeColor,
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.15'/%3E%3C/svg%3E")`
                    },
                    button: 'bg-[#f8f5f2] border-2 border-gray-300/50 shadow-sm font-serif text-gray-800',
                    card: 'bg-[#fdfbf7] border border-gray-200 shadow-sm'
                };
            case ProductTexture.WRAPPER:
                return {
                    bg: `bg-black/20`,
                    container: {
                        background: `linear-gradient(135deg, ${themeColor} 0%, #000 100%)`
                    },
                    button: 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-lg border border-yellow-400/50 font-bold tracking-wider',
                    card: 'bg-white shadow-2xl border-l-4 border-gray-300'
                };
            default: // Cardboard
                return {
                    bg: `bg-black/5`,
                    container: {
                        backgroundColor: themeColor,
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='4' height='4' viewBox='0 0 4 4' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 3h1v1H1V3zm2-2h1v1H3V1z' fill='%23000000' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E")`
                    },
                    button: 'bg-white border-b-4 border-gray-200 text-gray-800',
                    card: 'bg-white border border-gray-200 shadow-md'
                };
        }
    };

    const textureStyle = getTextureStyles();
    const alternatives = analysis.alternatives[activeTab] || [];

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" style={textureStyle.container}>
            
             {textureType === ProductTexture.FOIL && (
                <div className="fixed inset-0 pointer-events-none bg-gradient-to-tr from-white/10 via-transparent to-black/10 mix-blend-overlay"></div>
            )}

            {/* Header */}
            <div className={`sticky top-0 backdrop-blur-md bg-white/10 border-b border-white/20 px-4 py-4 flex items-center justify-between z-20 shadow-lg`}>
                <div className="flex items-center gap-3">
                    {product?.image && (
                        <div className="w-12 h-12 rounded-full border-4 border-white/30 overflow-hidden shadow-lg relative group">
                             <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>
                            <img src={product.image} alt="" className="w-full h-full object-cover" />
                        </div>
                    )}
                    <h2 className={`text-2xl font-black tracking-tight ${textColor} drop-shadow-md truncate max-w-[200px]`}>
                        {analysis.productName}
                    </h2>
                </div>
                <button 
                    onClick={onClose}
                    className={`w-10 h-10 flex items-center justify-center rounded-full bg-black/20 ${textColor} backdrop-blur-sm`}
                >
                    <X size={24} strokeWidth={3} />
                </button>
            </div>

            <div className="max-w-3xl mx-auto p-4 space-y-8 pb-24 relative z-10">
                
                {/* Main Score Card - Renders Chip Card for Packets/Chips, else Standard Card */}
                {isPacket ? (
                    <div className="animate-in fade-in slide-in-from-bottom-10 duration-700">
                        <ChipAnalysisCard analysis={analysis} />
                    </div>
                ) : (
                    <div className={`p-8 rounded-[2.5rem] relative overflow-hidden ${textureStyle.card}`}>
                        {/* Texture Overlay on Card */}
                        <div className="absolute inset-0 opacity-5 pointer-events-none mix-blend-multiply bg-noise"></div>
                        
                        <div className="flex items-start justify-between relative z-10">
                            <div>
                                <p className="text-xs font-black uppercase tracking-[0.2em] opacity-60 text-gray-500">Health Score</p>
                                <div className={`text-8xl font-black mt-2 tracking-tighter text-gray-900 flex items-baseline gap-2 drop-shadow-sm`}>
                                    {analysis.healthScore}
                                    <span className="text-3xl opacity-30 font-bold">/100</span>
                                </div>
                            </div>
                            <div className={`px-6 py-3 rounded-2xl font-bold text-lg shadow-inner
                                ${analysis.healthScore > 75 ? 'bg-green-100 text-green-800' : analysis.healthScore > 40 ? 'bg-yellow-100 text-yellow-900' : 'bg-red-100 text-red-900'}
                            `}>
                                {analysis.healthScore > 75 ? 'Excellent' : analysis.healthScore > 40 ? 'Average' : 'Poor'}
                            </div>
                        </div>

                        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-red-50/80 border border-red-100 rounded-3xl p-5">
                                <div className="flex items-center gap-2 text-red-700 font-black uppercase text-xs tracking-widest mb-4">
                                    <AlertTriangle size={16} />
                                    <span>Alerts</span>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {analysis.badIngredients.map((ing, i) => (
                                        <span key={i} className="px-3 py-1.5 bg-white text-red-800 text-xs rounded-lg font-bold shadow-sm border border-red-100">
                                            {ing}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="bg-gray-50/80 border border-gray-100 rounded-2xl p-4 flex justify-between items-center">
                                    <span className="text-xs font-bold uppercase opacity-60 text-gray-600">Sugar Content</span>
                                    <span className="font-black text-gray-800 text-lg">{analysis.sugarContent}</span>
                                </div>
                                <div className="bg-gray-50/80 border border-gray-100 rounded-2xl p-4 flex justify-between items-center">
                                    <span className="text-xs font-bold uppercase opacity-60 text-gray-600">Est. Price</span>
                                    <span className="font-black text-gray-800 text-lg">{analysis.priceEstimate}</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 p-6 rounded-3xl bg-blue-50/50 border border-blue-100 text-blue-900/80">
                            <p className="text-base font-medium leading-relaxed">
                                "{analysis.verdict}"
                            </p>
                        </div>
                    </div>
                )}

                {/* Alternatives Section */}
                <div>
                    <h3 className={`text-3xl font-black mb-8 px-2 ${textColor} flex items-center gap-3 drop-shadow-md`}>
                        Smart Swaps <ArrowRight className="opacity-60" size={24} strokeWidth={3} />
                    </h3>
                    
                    {/* Textured Tabs */}
                    <div className="flex p-2 bg-black/5 rounded-[2rem] mb-8 relative overflow-hidden">
                         {/* Background for tabs */}
                         <div className="absolute inset-0 backdrop-blur-md"></div>

                        {(['health', 'taste', 'price'] as const).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => { setActiveTab(tab); setSelectedAlternative(null); }}
                                className={`flex-1 py-4 rounded-[1.5rem] text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 relative z-10
                                    ${activeTab === tab 
                                        ? `${textureStyle.button} scale-100 ring-1 ring-white/50` 
                                        : `${textColor} opacity-60`
                                    }`}
                            >
                                {tab === 'health' && <Heart size={18} className={activeTab === tab ? 'fill-red-500 text-red-500' : ''} />}
                                {tab === 'taste' && <ThumbsUp size={18} className={activeTab === tab ? 'fill-orange-500 text-orange-500' : ''} />}
                                {tab === 'price' && <DollarSign size={18} className={activeTab === tab ? 'fill-green-500 text-green-500' : ''} />}
                                <span>{tab}</span>
                            </button>
                        ))}
                    </div>

                    <div className="space-y-6">
                        {alternatives.map((alt, idx) => (
                            <div 
                                key={idx}
                                onClick={() => setSelectedAlternative(selectedAlternative === alt ? null : alt)}
                                className={`
                                    rounded-[2rem] overflow-hidden border cursor-pointer relative
                                    ${selectedAlternative === alt 
                                        ? `bg-white ring-8 ring-white/20 shadow-2xl z-10` 
                                        : 'bg-white/90 shadow-lg border-transparent'}
                                `}
                            >
                                <div className="p-6 flex justify-between items-start">
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <h4 className="font-black text-2xl text-gray-900 tracking-tight">{alt.name}</h4>
                                            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-gray-900 text-white tracking-wider">
                                                {alt.verdict_short}
                                            </span>
                                        </div>
                                        <p className="text-gray-500 font-medium leading-snug max-w-xs">{alt.reason}</p>
                                    </div>
                                    <div className="text-right pl-4">
                                        <span className="block font-black text-gray-900 text-2xl">{alt.price}</span>
                                        <button className={`mt-4 text-xs font-bold px-6 py-3 rounded-xl uppercase tracking-wider
                                            ${selectedAlternative === alt ? 'bg-gray-100 text-gray-600' : 'bg-black text-white shadow-lg'}
                                        `}>
                                            {selectedAlternative === alt ? 'Close' : 'Compare'}
                                        </button>
                                    </div>
                                </div>

                                {/* Comparison Chart Area */}
                                {selectedAlternative === alt && (
                                    <div className="px-6 pb-8">
                                        <div className="mt-2 pt-6 border-t border-dashed border-gray-200">
                                            <ComparisonChart 
                                                metrics={alt.metrics} 
                                                productName="This Product" 
                                                alternativeName={alt.name}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sources */}
                {analysis.groundingUrls && analysis.groundingUrls.length > 0 && (
                    <div className={`mt-12 p-6 rounded-3xl bg-black/10 border border-white/10 backdrop-blur-sm text-center`}>
                        <h4 className={`text-[10px] font-bold uppercase mb-3 opacity-50 ${textColor}`}>Data Sourced From</h4>
                        <div className="flex flex-wrap justify-center gap-2">
                            {analysis.groundingUrls.map((url, i) => (
                                <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/30 transition-colors text-xs font-medium text-white truncate max-w-[200px]">
                                    {new URL(url).hostname}
                                </a>
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};
