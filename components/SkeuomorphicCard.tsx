import React, { useState } from 'react';
import { ProductType } from '../types';

interface SkeuomorphicCardProps {
    name: string;
    type: ProductType;
    color: string;
    accentColor?: string;
    image: string;
    onClick: () => void;
    selected?: boolean;
}

export const SkeuomorphicCard: React.FC<SkeuomorphicCardProps> = ({ name, type, color, accentColor, image, onClick, selected }) => {
    const [imgError, setImgError] = useState(false);
    
    // --- 1. 3D CAN MODEL (For Drinks/Thums Up) ---
    const renderCan = () => (
        <div className="relative w-28 h-48 group">
            {/* Shadow */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-20 h-4 bg-black/30 blur-md rounded-[100%]"></div>

            {/* Main Can Body */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden z-10 shadow-2xl" style={{ borderRadius: '16px / 8px' }}>
                {/* Metallic Rim Top */}
                <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-gray-200 via-gray-100 to-gray-400 z-30 border-b border-gray-400/50" style={{ clipPath: 'ellipse(100% 30% at 50% 0%)' }}></div>
                <div className="absolute top-1 left-2 right-2 h-6 bg-gradient-to-b from-gray-300 to-gray-100 z-20 rounded-[50%] border border-gray-400/30"></div>

                {/* Label / Image */}
                <div className="absolute inset-0 bg-gray-800">
                    {!imgError ? (
                        <img 
                            src={image} 
                            alt={name} 
                            className="w-full h-full object-cover scale-[1.35]" 
                            onError={() => setImgError(true)}
                        />
                    ) : (
                        <div className="w-full h-full bg-red-700 flex items-center justify-center text-white font-black text-3xl">
                            {name[0]}
                        </div>
                    )}
                </div>

                {/* Cylindrical Shine / Overlay */}
                <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-r from-black/50 via-transparent to-black/50 mix-blend-multiply"></div>
                <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-r from-transparent via-white/20 to-transparent mix-blend-overlay opacity-80" style={{ backgroundSize: '200% 100%' }}></div>
                
                {/* Strong Highlight Strip */}
                <div className="absolute top-0 left-[25%] w-1/6 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent blur-sm z-20"></div>

                {/* Metallic Rim Bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-gray-400 via-gray-300 to-gray-200 z-30 opacity-90" style={{ clipPath: 'ellipse(100% 30% at 50% 100%)' }}></div>
            </div>

             {/* Name Tag */}
             <div className="absolute -bottom-8 left-0 right-0 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{name}</span>
            </div>
        </div>
    );

    // --- 2. 3D PACKET MODEL (For Lays/Chips) ---
    const renderPacket = () => (
        <div className="relative w-36 h-48 group">
            {/* Shadow */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-6 bg-black/20 blur-lg rounded-[100%]"></div>

            {/* Main Packet Body */}
            <div className="relative w-full h-full z-10">
                 {/* The Packet Shape */}
                <div className="relative w-full h-full shadow-xl rounded-lg overflow-hidden bg-yellow-500 transform-gpu rotate-x-6"
                     style={{ 
                         borderRadius: '4px',
                         boxShadow: 'inset 0 0 40px rgba(0,0,0,0.3), 0 10px 20px rgba(0,0,0,0.2)'
                     }}>
                    
                    {/* Crimped Top */}
                    <div className="absolute top-0 left-0 right-0 h-3 z-30 bg-yellow-600" 
                         style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.2) 3px, transparent 4px)' }}></div>
                    
                    {/* Crimped Bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-3 z-30 bg-yellow-600" 
                         style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.2) 3px, transparent 4px)' }}></div>

                    {/* Image */}
                    {!imgError ? (
                        <img 
                            src={image} 
                            alt={name} 
                            className="w-full h-full object-cover scale-110"
                            onError={() => setImgError(true)}
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: color }}>PACKET</div>
                    )}

                    {/* Air Puff Gradient (Highlights center, darkens edges) */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.4)_0%,_transparent_60%,_rgba(0,0,0,0.4)_100%)] pointer-events-none mix-blend-hard-light"></div>
                    
                    {/* Vertical Glossy Reflection */}
                    <div className="absolute top-0 bottom-0 left-[30%] w-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 blur-md pointer-events-none"></div>
                    
                    {/* Crinkles overlay */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply" 
                         style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}>
                    </div>
                </div>
            </div>
             {/* Name Tag */}
             <div className="absolute -bottom-8 left-0 right-0 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{name}</span>
            </div>
        </div>
    );

    // --- 3. 3D BOX MODEL (For Biscuits/Dark Fantasy) ---
    const renderBox = () => (
        <div className="relative w-40 h-48 group">
             {/* 3D Wrapper */}
            <div className="relative w-32 h-44 mx-auto transform-style-3d rotate-y-[-25deg] rotate-x-[10deg]">
                
                {/* Front Face */}
                <div className="absolute inset-0 bg-white backface-hidden shadow-lg rounded-[2px] overflow-hidden transform translate-z-[15px]">
                     {!imgError ? (
                        <img 
                            src={image} 
                            alt={name} 
                            className="w-full h-full object-cover" 
                            onError={() => setImgError(true)}
                        />
                    ) : (
                        <div className="w-full h-full bg-gray-800 flex items-center justify-center text-white" style={{ backgroundColor: color }}>BOX</div>
                    )}
                    {/* Inner Shadow for depth */}
                    <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.4)] pointer-events-none"></div>
                    {/* Gloss */}
                     <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/20 to-transparent pointer-events-none"></div>
                </div>

                {/* Right Side Face (Depth) */}
                <div className="absolute top-0 right-0 w-[30px] h-full origin-right transform rotate-y-[90deg] translate-x-[0px]">
                    <div className="w-full h-full bg-gray-800 relative overflow-hidden border-l border-white/10">
                         <div className="absolute inset-0" style={{ backgroundColor: accentColor || color }}></div>
                         <div className="absolute inset-0 bg-black/40"></div> {/* Shadow for side */}
                    </div>
                </div>

                {/* Top Face */}
                <div className="absolute top-0 left-0 w-full h-[30px] origin-top transform rotate-x-[90deg] translate-y-[0px]">
                    <div className="w-full h-full bg-gray-700 relative overflow-hidden border-b border-white/10">
                        <div className="absolute inset-0" style={{ backgroundColor: accentColor || color }}></div>
                        <div className="absolute inset-0 bg-white/20"></div> {/* Highlight for top */}
                    </div>
                </div>

                 {/* Drop Shadow (transformed to lie flat) */}
                 <div className="absolute -bottom-10 left-0 w-full h-10 bg-black/30 blur-md transform rotate-x-[90deg] translate-z-[-50px]"></div>
            </div>

             {/* Name Tag */}
             <div className="absolute -bottom-8 left-0 right-0 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{name}</span>
            </div>
        </div>
    );

    // --- Render Dispatcher ---
    return (
        <div onClick={onClick} className="cursor-pointer mb-12">
            {type === ProductType.BOTTLE && renderCan()}
            {type === ProductType.PACKET && renderPacket()}
            {type === ProductType.BOX && renderBox()}
            
            {/* Fallback for other types (if added later) */}
            {![ProductType.BOTTLE, ProductType.PACKET, ProductType.BOX].includes(type) && renderPacket()}
        </div>
    );
};