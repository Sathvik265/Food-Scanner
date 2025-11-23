
import React, { useState } from 'react';
import { Search, Upload, Sparkles } from 'lucide-react';
import { POPULAR_PRODUCTS, CACHED_ANALYSIS } from './constants';
import { SkeuomorphicCard } from './components/SkeuomorphicCard';
import { AnalysisView } from './components/AnalysisView';
import { analyzeProductWithGemini } from './services/geminiService';
import { AnalysisResult, PredefinedProduct, ProductType } from './types';

const App: React.FC = () => {
    const [searchText, setSearchText] = useState('');
    const [loading, setLoading] = useState(false);
    
    // We also need to store the product that was analyzed to pass to the view
    const [analyzedProduct, setAnalyzedProduct] = useState<PredefinedProduct | undefined>(undefined);
    
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    const triggerAnalysis = async (name: string, product?: PredefinedProduct, file?: File) => {
        setError(null);
        setAnalysisResult(null);
        setAnalyzedProduct(product); 
        setLoading(true);

        // CHECK CACHE / BACKEND FIRST
        // If we have a predefined product name or an exact string match in our constants
        const cacheKey = product?.name || name;
        if (!file && CACHED_ANALYSIS[cacheKey]) {
            // Simulate network delay for realism, but fast
            setTimeout(() => {
                setAnalysisResult(CACHED_ANALYSIS[cacheKey]);
                setLoading(false);
            }, 600);
            return;
        }

        try {
            const apiPromise = analyzeProductWithGemini(name, file);
            const result = await apiPromise;
            setAnalysisResult(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            // Only set loading false here if we didn't use cache
            if (file || !CACHED_ANALYSIS[cacheKey]) {
                setLoading(false);
            }
        }
    };

    const handleProductClick = (product: PredefinedProduct) => {
        triggerAnalysis(product.name, product);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            triggerAnalysis("Product from Image", undefined, e.target.files[0]);
        }
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchText.trim()) {
            triggerAnalysis(searchText);
        }
    };

    return (
        <div className="min-h-screen bg-[#f0f2f5] text-gray-800 font-sans relative overflow-x-hidden">
            
            {/* Static Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" 
                 style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>
            
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-30 border-b border-gray-200">
                <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
                        <div className="bg-gradient-to-br from-orange-500 to-red-600 p-2 rounded-xl text-white shadow-lg shadow-orange-500/30">
                            <Sparkles size={24} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black tracking-tighter text-gray-900 leading-none">Desi<span className="text-orange-600">Scan</span></h1>
                            <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Eat Smart India</p>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 py-12 space-y-16 relative z-10">
                
                {/* Hero / Search Section */}
                <section className="text-center space-y-8">
                    <div className="space-y-2">
                         <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-tight">
                            Know What You <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">Really Eat</span>
                        </h2>
                        <p className="text-lg text-gray-500 max-w-xl mx-auto font-medium">
                            AI-powered analyzer for Indian packaged foods. Find hidden sugars and better alternatives instantly.
                        </p>
                    </div>

                    <div className="bg-white p-2 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 max-w-xl mx-auto flex items-center">
                        <form onSubmit={handleSearchSubmit} className="flex-1 flex items-center pl-4">
                            <Search className="text-gray-400 mr-3" />
                            <input 
                                type="text"
                                placeholder="Scan chips, drinks, chocolates..." 
                                className="w-full outline-none text-lg text-gray-700 bg-transparent font-medium placeholder:font-normal"
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                            />
                        </form>
                        
                        <div className="flex items-center gap-2 pr-1">
                             <label className="p-3 bg-gray-50 hover:bg-blue-50 text-gray-500 hover:text-blue-600 rounded-xl cursor-pointer border border-transparent hover:border-blue-100" title="Upload Image">
                                <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                                <Upload size={20} />
                            </label>
                            <button 
                                onClick={handleSearchSubmit}
                                className="px-6 py-3 bg-gray-900 hover:bg-black text-white rounded-xl font-bold shadow-lg"
                            >
                                Analyze
                            </button>
                        </div>
                    </div>
                </section>

                {/* Popular Products Grid */}
                <section className="space-y-8">
                    <div className="flex items-center justify-center gap-4">
                        <div className="h-px w-12 bg-gray-300"></div>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Popular in India</span>
                        <div className="h-px w-12 bg-gray-300"></div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-y-12 gap-x-8 place-items-center pb-10">
                        {POPULAR_PRODUCTS.map((product) => (
                            <SkeuomorphicCard
                                key={product.id}
                                name={product.name}
                                type={product.type}
                                color={product.color}
                                accentColor={product.accentColor}
                                image={product.image}
                                onClick={() => handleProductClick(product)}
                            />
                        ))}
                    </div>
                </section>
            </main>

            {/* Static Loading Overlay */}
            {loading && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="bg-white px-8 py-6 rounded-2xl shadow-2xl flex flex-col items-center">
                        <p className="font-bold text-gray-800 text-xl">Analyzing Product...</p>
                        <p className="text-gray-500 text-sm mt-2">Please wait</p>
                    </div>
                </div>
            )}

            {/* Error Toast */}
            {error && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 z-[60] max-w-sm">
                    <div className="bg-white/20 p-2 rounded-full">
                        <Sparkles size={16} className="rotate-180" />
                    </div>
                    <div>
                        <p className="font-bold text-sm">Analysis Failed</p>
                        <p className="text-xs text-white/80">{error}</p>
                    </div>
                    <button onClick={() => setError(null)} className="ml-auto text-white/60 hover:text-white text-xl leading-none">&times;</button>
                </div>
            )}

            {/* Analysis Modal */}
            {analysisResult && (
                <AnalysisView 
                    analysis={analysisResult} 
                    product={analyzedProduct}
                    onClose={() => setAnalysisResult(null)} 
                />
            )}
        </div>
    );
};

export default App;
