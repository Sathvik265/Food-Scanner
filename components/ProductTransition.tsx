
import React, { useEffect, useState } from 'react';
import { ProductType, PredefinedProduct, ProductTexture } from '../types';

interface ProductTransitionProps {
    product: PredefinedProduct;
    isLoading: boolean;
    onAnimationComplete: () => void;
}

export const ProductTransition: React.FC<ProductTransitionProps> = ({ product, isLoading, onAnimationComplete }) => {
    const [phase, setPhase] = useState<number>(0);

    // Animation Timeline
    useEffect(() => {
        // Phase 1: Prepare/Enter
        const t1 = setTimeout(() => setPhase(1), 100);
        // Phase 2: Action (Pour/Rip/Open/Spread/Sprinkle)
        const t2 = setTimeout(() => setPhase(2), 800);
        return () => { clearTimeout(t1); clearTimeout(t2); };
    }, []);

    // Wait for loading to finish before moving to fill phase
    useEffect(() => {
        if (!isLoading && phase === 2) {
            // Allow the "action" animation to play for at least 2s for chips to fall
            const t = setTimeout(() => setPhase(3), 2000); 
            return () => clearTimeout(t);
        }
    }, [isLoading, phase]);

    // Completion
    useEffect(() => {
        if (phase === 3) {
            const t = setTimeout(onAnimationComplete, 1000); 
            return () => clearTimeout(t);
        }
    }, [phase, onAnimationComplete]);

    return (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-end pointer-events-none overflow-hidden font-sans">
            {/* Background Dimmer */}
            <div className={`absolute inset-0 bg-black/80 transition-opacity duration-1000 ${phase >= 3 ? 'opacity-0' : 'opacity-100'}`} />
            
            {/* Main Animation Stage */}
            <div className={`relative z-20 w-full h-full flex items-center justify-center transition-all duration-1000 transform ${phase >= 3 ? 'scale-150 opacity-0 translate-y-40' : 'translate-y-[-10vh]'}`}>
                 <RealisticProductAnimation product={product} phase={phase} />
            </div>

            {/* Screen Fill / Submerge Effect */}
            <div 
                className="absolute bottom-0 left-0 w-full z-10 transition-all ease-in-out"
                style={{ 
                    height: phase < 2 ? '0%' : '120%',
                    transitionDuration: phase === 2 ? '4s' : '0.8s', // Slower fill for visual effect during load
                    backgroundColor: product.color,
                    opacity: phase === 3 ? 0 : 0.98
                }}
            >
                {/* Text during loading */}
                {phase === 2 && (
                    <div className="absolute bottom-32 left-0 w-full text-center animate-pulse text-white/50 font-bold tracking-widest uppercase text-sm">
                        Analyzing Ingredients...
                    </div>
                )}
                
                {/* Bubbles for Liquid */}
                {(product.texture === ProductTexture.LIQUID || product.type === ProductType.BOTTLE) && phase >= 2 && (
                    <div className="absolute inset-0 w-full h-full overflow-hidden">
                         {[...Array(20)].map((_, i) => (
                            <div key={i} 
                                 className="absolute bg-white/20 rounded-full animate-bounce"
                                 style={{
                                     width: Math.random() * 30 + 10 + 'px',
                                     height: Math.random() * 30 + 10 + 'px',
                                     left: Math.random() * 100 + '%',
                                     bottom: -50 + 'px',
                                     animationDuration: Math.random() * 3 + 2 + 's',
                                     animationDelay: Math.random() * 2 + 's'
                                 }}
                            />
                         ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const RealisticProductAnimation = ({ product, phase }: { product: PredefinedProduct, phase: number }) => {
    const { type, image, color, texture } = product;

    // --- 1. CREAMY (Butter, Cheese, Curd) ---
    if (texture === ProductTexture.CREAMY) {
        return (
            <div className="relative w-64 h-48 flex items-center justify-center">
                {/* The Product Tub/Block */}
                <div className={`
                    relative w-full h-full transition-all duration-700
                    ${phase >= 1 ? 'scale-110' : 'scale-100'}
                `}>
                    <img src={image} alt="" className="w-full h-full object-contain drop-shadow-2xl z-10 relative" />
                </div>
                
                {/* Knife Spreading Animation */}
                {phase >= 2 && (
                    <div className="absolute z-30 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
                        {/* Knife Shape */}
                        <div className="absolute w-40 h-8 bg-gray-200 rounded-full border border-gray-300 shadow-xl origin-left"
                             style={{
                                 top: '60%',
                                 left: '20%',
                                 animation: 'spread 1.5s ease-in-out forwards'
                             }}>
                                 <div className="absolute right-0 top-0 h-full w-12 bg-yellow-900/20 rounded-r-full"></div>
                        </div>
                        {/* Spread smear */}
                         <div className="absolute w-0 h-12 rounded-full opacity-80 mix-blend-overlay"
                             style={{
                                 top: '60%',
                                 left: '30%',
                                 backgroundColor: color,
                                 animation: 'smear 1.5s ease-in-out forwards'
                             }}
                         />
                    </div>
                )}
                <style>{`
                    @keyframes spread {
                        0% { transform: rotate(-10deg) translate(0, 0); opacity: 0; }
                        20% { opacity: 1; }
                        100% { transform: rotate(0deg) translate(150px, -20px); opacity: 0; }
                    }
                    @keyframes smear {
                        0% { width: 0; }
                        100% { width: 180px; }
                    }
                `}</style>
            </div>
        );
    }

    // --- 2. GRAINY (Salt, Spices, Coffee) ---
    if (texture === ProductTexture.GRAINY) {
        return (
            <div className="relative w-48 h-64">
                {/* Shaker / Packet */}
                <div className={`
                    w-full h-full relative transition-all duration-500 origin-top-right
                    ${phase >= 1 ? 'rotate-[-15deg]' : ''}
                    ${phase >= 2 ? 'animate-shake' : ''}
                `}>
                    <img src={image} alt="" className="w-full h-full object-contain drop-shadow-2xl" />
                </div>

                {/* Particles */}
                {phase >= 2 && (
                    <div className="absolute bottom-[-20%] left-[-20%] w-full h-screen pointer-events-none z-10">
                        {[...Array(40)].map((_, i) => (
                            <div key={i} 
                                 className="absolute rounded-full"
                                 style={{
                                     width: Math.random() * 6 + 2 + 'px',
                                     height: Math.random() * 6 + 2 + 'px',
                                     backgroundColor: color === '#ffffff' ? '#ddd' : color,
                                     left: Math.random() * 100 + 'px',
                                     top: '0',
                                     animation: `sprinkle 1s linear infinite`,
                                     animationDelay: Math.random() * 1 + 's'
                                 }}
                            />
                        ))}
                    </div>
                )}
                <style>{`
                    @keyframes animate-shake {
                        0%, 100% { transform: rotate(-15deg); }
                        50% { transform: rotate(-25deg) translateY(10px); }
                    }
                    @keyframes sprinkle {
                        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
                        100% { transform: translateY(400px) rotate(360deg); opacity: 0; }
                    }
                    .animate-shake { animation: animate-shake 0.2s infinite; }
                `}</style>
            </div>
        );
    }

    // --- 3. LIQUID / BOTTLE (Drinks) ---
    if (type === ProductType.BOTTLE || texture === ProductTexture.LIQUID) {
        return (
            <div className="relative w-48 h-[500px] flex justify-center">
                {/* Bottle Container */}
                <div className={`
                    relative z-20 w-48 h-80 transition-transform duration-700 ease-in-out origin-top-right
                    ${phase >= 1 ? 'rotate-[120deg] translate-x-20' : 'rotate-0'}
                    ${phase >= 2 ? 'translate-y-10' : ''}
                `}>
                    <img src={image} alt="" className="w-full h-full object-contain drop-shadow-2xl" />
                    
                    {/* Cap flying off */}
                    <div className={`absolute top-0 right-0 w-12 h-8 bg-gray-800 rounded-t-md transition-all duration-500
                        ${phase >= 1 ? 'opacity-100 translate-y-[-50px] translate-x-[50px] rotate-45 opacity-0' : 'opacity-0'}
                    `}></div>
                </div>

                {/* The Liquid Stream */}
                <div className={`
                    absolute top-40 right-[-20px] z-10 w-16 bg-current rounded-full transition-all duration-200 origin-top
                    overflow-hidden blur-[1px]
                `}
                style={{ 
                    height: phase >= 2 ? '120vh' : '0',
                    backgroundColor: color,
                    opacity: phase >= 2 ? 0.9 : 0,
                    transform: phase >= 1 ? 'translate(50px, 0)' : 'translate(0,0)'
                }}>
                    <div className="absolute inset-0 opacity-30 bg-gradient-to-r from-transparent via-white to-transparent w-[200%]"
                         style={{ animation: phase >= 2 ? 'flow 0.5s linear infinite' : 'none' }} />
                </div>
                <style>{`@keyframes flow { 0% { transform: translateX(-50%); } 100% { transform: translateX(0%); } }`}</style>
            </div>
        );
    }

    // --- 4. PACKET / FOIL (Chips, Noodles) ---
    if (type === ProductType.PACKET || texture === ProductTexture.FOIL) {
        // Using a high-quality transparent single chip image
        const chipUrl = "https://freepngimg.com/thumb/potato_chips/5-2-potato-chips-png-hd.png";
        
        return (
            <div className="relative w-64 h-80">
                 {/* Main Packet Container */}
                <div className="absolute inset-0 w-full h-full">
                    
                    {/* 1. BOTTOM PART OF PACKET (Static body) */}
                    <div className={`
                        absolute inset-0 w-full h-full transition-transform duration-200 ease-in-out overflow-hidden
                        ${phase === 1 ? 'animate-wiggle' : ''}
                        ${phase >= 2 ? 'translate-y-2' : ''}
                    `}
                    style={{
                        clipPath: 'polygon(0% 25%, 100% 25%, 100% 100%, 0% 100%)', // Cut off top
                    }}>
                        <img src={image} alt="" className="w-full h-full object-cover drop-shadow-2xl relative z-20" />
                        
                        {/* Crimped Bottom Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 h-4 z-30 bg-yellow-600/50 mix-blend-multiply" 
                             style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.3) 3px, transparent 4px)' }}></div>
                        
                        {/* Glossy Highlight Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none z-40 mix-blend-overlay"></div>
                    </div>

                    {/* 2. TOP PART OF PACKET (Tearing away) */}
                    <div className={`
                        absolute inset-0 w-full h-full transition-all duration-700 ease-out overflow-hidden
                        ${phase === 1 ? 'animate-wiggle' : ''}
                        ${phase >= 2 ? 'translate-y-[-150px] rotate-[-15deg] opacity-0 scale-90' : ''}
                    `}
                    style={{
                        clipPath: 'polygon(0% 0%, 100% 0%, 100% 25%, 0% 25%)', // Keep only top
                    }}>
                        <img src={image} alt="" className="w-full h-full object-cover drop-shadow-xl relative z-20" />
                        
                        {/* Crimped Top Overlay */}
                        <div className="absolute top-0 left-0 right-0 h-4 z-30 bg-yellow-600/50 mix-blend-multiply" 
                             style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.3) 3px, transparent 4px)' }}></div>

                         {/* Tear Edge Ruffle */}
                         <div className="absolute top-[24%] left-0 right-0 h-2 bg-white/80" 
                             style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 5% 50%, 10% 100%, 15% 50%, 20% 100%, 25% 50%, 30% 100%, 35% 50%, 40% 100%, 45% 50%, 50% 100%, 55% 50%, 60% 100%, 65% 50%, 70% 100%, 75% 50%, 80% 100%, 85% 50%, 90% 100%, 95% 50%)' }}></div>
                    </div>
                </div>

                {/* Falling Chips */}
                {phase >= 2 && (
                    <div className="fixed inset-0 pointer-events-none z-50">
                         {[...Array(40)].map((_, i) => {
                             // Randomize parameters
                             const left = Math.random() * 100; // 0-100% screen width
                             const duration = Math.random() * 2 + 2; // 2s-4s fall duration
                             const delay = Math.random() * 1.5; // Start times staggered
                             const size = Math.random() * 60 + 50; // 50-110px size (larger chips)
                             const rotation = Math.random() * 360;
                             
                             return (
                                <img 
                                    key={i}
                                    src={chipUrl}
                                    alt=""
                                    className="absolute object-contain"
                                    style={{
                                        left: `${left}%`,
                                        top: '-20vh', // Start above the card area (effectively top of screen)
                                        width: `${size}px`,
                                        height: 'auto', // Preserve aspect ratio so they don't look like burgers
                                        transform: `rotate(${rotation}deg)`,
                                        opacity: 0, // Start hidden until animation starts
                                        animation: `fall-chip ${duration}s linear forwards ${delay}s`
                                    }}
                                />
                             );
                        })}
                    </div>
                )}
                
                <style>{`
                    @keyframes wiggle { 
                        0%, 100% { transform: rotate(-2deg); } 
                        50% { transform: rotate(2deg); } 
                    }
                    .animate-wiggle { animation: wiggle 0.1s infinite; }

                    @keyframes fall-chip {
                        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
                        10% { opacity: 1; }
                        100% { transform: translateY(120vh) rotate(${720}deg); opacity: 1; }
                    }
                `}</style>
            </div>
        );
    }

    // --- 5. BAR / WRAPPER (Chocolate) ---
    if (type === ProductType.BAR || texture === ProductTexture.WRAPPER) {
        return (
            <div className="relative w-64 h-64 flex items-center justify-center">
                <div className={`relative transition-all duration-500 ${phase >= 1 ? 'scale-110' : ''}`}>
                     {/* Wrapper sliding off */}
                     <div className={`absolute inset-0 z-20 transition-all duration-700 ease-in-out`}
                          style={{ 
                              transform: phase >= 2 ? 'translateX(-120%) rotate(-10deg)' : 'translateX(0)',
                              opacity: phase >= 2 ? 0 : 1
                          }}>
                         <img src={image} alt="" className="w-full h-full object-cover rounded-md shadow-lg" />
                     </div>

                     {/* The Chocolate inside snapping */}
                     <div className="flex items-center justify-center">
                         <div className={`w-32 h-16 rounded-l-md shadow-xl bg-[#3b0764] flex items-center justify-center border-r border-white/10 transition-transform duration-500 ${phase >= 2 ? 'rotate-[-5deg] translate-y-2' : ''}`} style={{backgroundColor: product.accentColor}}></div>
                         <div className={`w-32 h-16 rounded-r-md shadow-xl bg-[#3b0764] flex items-center justify-center border-l border-black/20 transition-transform duration-500 ${phase >= 2 ? 'rotate-[5deg] translate-y-4 translate-x-2' : ''}`} style={{backgroundColor: product.accentColor}}></div>
                     </div>
                </div>
            </div>
        );
    }

    // --- 6. BOX (Cereal, Juice Box) ---
    if (type === ProductType.BOX || texture === ProductTexture.CARDBOARD) {
         return (
            <div className="relative w-56 h-64">
                <div className={`
                    w-full h-full transition-all duration-500 origin-bottom
                    ${phase >= 1 ? 'scale-110' : ''}
                    ${phase >= 2 ? 'rotate-x-12 skew-x-2' : ''}
                `}>
                    <img src={image} alt="" className="w-full h-full object-contain drop-shadow-2xl" />
                    
                    {/* Flap Opening Animation */}
                    {phase >= 2 && (
                         <div className="absolute top-0 left-[10%] w-[80%] h-4 bg-white/80 origin-bottom animate-flap-open"></div>
                    )}
                </div>
                
                {/* Content Pouring out */}
                {phase >= 2 && (
                    <div className="absolute top-1/2 left-1/2 w-full h-full flex justify-center pointer-events-none">
                         <div className="w-32 h-full bg-gradient-to-b from-transparent to-orange-500/50 blur-xl animate-pulse"></div>
                    </div>
                )}
                <style>{`
                    @keyframes flap-open {
                        0% { transform: rotateX(0deg); }
                        100% { transform: rotateX(-90deg); }
                    }
                    .animate-flap-open { animation: flap-open 0.3s forwards; }
                `}</style>
            </div>
        );
    }

    // Fallback
    return (
        <div className="relative w-64 h-64">
            <div className={`w-full h-full transition-all duration-500 ${phase >= 1 ? 'scale-110 rotate-6' : ''}`}>
                <img src={image} alt="" className="w-full h-full object-contain drop-shadow-2xl" />
            </div>
             {phase >= 2 && (
                 <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-full h-full bg-white/50 rounded-full animate-ping"></div>
                 </div>
             )}
        </div>
    );
};
