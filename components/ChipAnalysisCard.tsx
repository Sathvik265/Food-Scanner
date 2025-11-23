
import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { AnalysisResult } from '../types';

interface ChipAnalysisCardProps {
    analysis: AnalysisResult;
}

export const ChipAnalysisCard: React.FC<ChipAnalysisCardProps> = ({ analysis }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [chipPath, setChipPath] = useState('');
  const [blisters, setBlisters] = useState<any[]>([]);
  const [seasoning, setSeasoning] = useState<any[]>([]);
  const [burns, setBurns] = useState<any[]>([]);
  
  const contentRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Dynamic dimensions state - Start with a reasonable default
  const [viewBox, setViewBox] = useState({ w: 650, h: 520 });

  // 1. Measure content and set size to scale the chip
  useLayoutEffect(() => {
      if (contentRef.current) {
          const height = contentRef.current.offsetHeight;
          // Add substantial padding (vertical) to ensure text fits comfortably inside the organic shape
          // The organic shape tapers at edges, so we need extra buffer.
          const newH = Math.max(520, height + 280); 
          const newW = 650; // Fixed width for consistency
          setViewBox({ w: newW, h: newH });
      }
  }, [analysis]);

  // 2. Generate Chip Data when dimensions change
  useEffect(() => {
    const { w: VIEWBOX_W, h: VIEWBOX_H } = viewBox;

    const generateChipPath = () => {
      const points = [];
      const cx = VIEWBOX_W / 2;
      const cy = VIEWBOX_H / 2;
      // Scale the radius based on dimensions
      const rx = VIEWBOX_W / 2 - 25;
      const ry = VIEWBOX_H / 2 - 25;
      const waves = 55; 
      const amplitude = 6; 

      for (let i = 0; i <= 360; i += 1) {
        const angle = (i * Math.PI) / 180;
        
        // Ellipse formula
        let r = (rx * ry) / Math.sqrt((ry * Math.cos(angle)) ** 2 + (rx * Math.sin(angle)) ** 2);
        
        // Crinkle effect
        const waveOffset = Math.sin((angle * waves) + (Math.PI / 2.5)) * amplitude;
        r += waveOffset;
        
        // "Folded edge" irregularity - creating deeper dents
        const deepDent = Math.sin(angle * 3) * 8;
        const randomWobble = Math.sin(angle * 11) * 3 + Math.cos(angle * 7) * 4; 
        r += deepDent + randomWobble;

        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        points.push(`${x},${y}`);
      }
      return `M ${points.join(' L ')} Z`;
    };

    // 2. Generate "Fried Blisters" (Large Bubbles)
    const generateBlisters = () => {
        const items = [];
        const count = Math.floor(VIEWBOX_H / 30); // Scale count with height
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const r = Math.random() * (Math.min(VIEWBOX_W, VIEWBOX_H) / 2.5);
            const cx = (VIEWBOX_W / 2) + r * Math.cos(angle);
            const cy = (VIEWBOX_H / 2) + r * Math.sin(angle);
            const rx = 15 + Math.random() * 25;
            const ry = 10 + Math.random() * 20;
            const rot = Math.random() * 360;
            items.push({ cx, cy, rx, ry, rot });
        }
        return items;
    }

    // 3. Generate "Seasoning/Specs" (Small details)
    const generateSeasoning = () => {
        const items = [];
        const count = Math.floor(VIEWBOX_H * 0.3); 
        for (let i = 0; i < count; i++) {
            const cx = Math.random() * VIEWBOX_W;
            const cy = Math.random() * VIEWBOX_H;
            // Ellipse check to keep specs somewhat inside
            const dx = cx - VIEWBOX_W/2;
            const dy = cy - VIEWBOX_H/2;
            if ((dx*dx)/((VIEWBOX_W/2)**2) + (dy*dy)/((VIEWBOX_H/2)**2) < 0.85) {
                 items.push({ cx, cy, r: 1 + Math.random() * 2, opacity: Math.random() * 0.5 });
            }
        }
        return items;
    }

    // 4. Generate "Burn Spots" (Darker toasted areas)
    const generateBurns = () => {
        const items = [];
        const count = 5;
        for (let i = 0; i < count; i++) {
            const cx = Math.random() * VIEWBOX_W;
            const cy = Math.random() * VIEWBOX_H;
             const dx = cx - VIEWBOX_W/2;
            const dy = cy - VIEWBOX_H/2;
             if ((dx*dx)/((VIEWBOX_W/2)**2) + (dy*dy)/((VIEWBOX_H/2)**2) < 0.8) {
                 items.push({ cx, cy, rx: 40 + Math.random() * 60, ry: 20 + Math.random() * 40, rot: Math.random()*180 });
             }
        }
        return items;
    }

    setChipPath(generateChipPath());
    setBlisters(generateBlisters());
    setSeasoning(generateSeasoning());
    setBurns(generateBurns());

  }, [viewBox]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    // Gentle 3D tilt
    const rotateY = ((x - centerX) / centerX) * 5;
    const rotateX = ((centerY - y) / centerY) * 5;
    setRotation({ x: rotateX, y: rotateY });
  };

  return (
    <div className="flex justify-center w-full my-8" style={{ perspective: '1000px' }}>
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setRotation({x:0, y:0})}
        className="relative transition-transform duration-100 ease-out group cursor-pointer"
        style={{
            width: '100%',
            maxWidth: '650px',
            // Scale container height based on generated aspect ratio
            aspectRatio: `${viewBox.w}/${viewBox.h}`,
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            transformStyle: 'preserve-3d',
        }}
      >
         {/* Floor Shadow */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] bg-black/40 blur-[40px] rounded-[50%] -z-10 transition-all duration-300 group-hover:scale-105"></div>

         <svg viewBox={`0 0 ${viewBox.w} ${viewBox.h}`} className="w-full h-full overflow-visible drop-shadow-xl">
            <defs>
              {/* 1. RIDGES */}
              <linearGradient id="ridges" x1="0%" y1="0%" x2="100%" y2="100%" gradientTransform="rotate(35)">
                 {Array.from({ length: 31 }).map((_, i) => {
                    const offset = i * (100/30);
                    const color = i % 2 === 0 ? "#ffcc4d" : "#d48817"; 
                    return <stop key={i} offset={`${offset}%`} stopColor={color} />;
                 })}
              </linearGradient>

              {/* 2. BLISTER HIGHLIGHTS */}
              <radialGradient id="blisterGrad">
                <stop offset="30%" stopColor="#fff5d6" stopOpacity="0.8" />
                <stop offset="95%" stopColor="#d48817" stopOpacity="0.0" />
              </radialGradient>

              {/* 3. TEXTURE */}
              <filter id="potatoNoise">
                <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="5" stitchTiles="stitch" result="noise" />
                <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.4 0" in="noise" result="softNoise" />
                <feComposite operator="in" in="softNoise" in2="SourceGraphic" />
              </filter>

              {/* 4. GREASE/OIL REFLECTION */}
              <radialGradient id="oilSheen" cx="50%" cy="40%" r="55%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="40%" stopColor="#ffffff" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#9e5a08" stopOpacity="0.3" />
              </radialGradient>

              {/* 5. BURN VIGNETTE */}
              <radialGradient id="burnEdge" cx="50%" cy="50%" r="50%">
                <stop offset="80%" stopColor="#8a4b0d" stopOpacity="0" />
                <stop offset="100%" stopColor="#8a4b0d" stopOpacity="0.6" />
              </radialGradient>
            </defs>

            {/* Layer Stack */}
            <path d={chipPath} fill="url(#ridges)" stroke="#b06d15" strokeWidth="2" />
            
            {burns.map((b, i) => (
                <g key={`burn-${i}`} transform={`rotate(${b.rot} ${b.cx} ${b.cy})`}>
                    <ellipse cx={b.cx} cy={b.cy} rx={b.rx} ry={b.ry} fill="#a65e0f" style={{ mixBlendMode: 'multiply', opacity: 0.3, filter: 'blur(10px)' }} />
                </g>
            ))}
            
            {blisters.map((b, i) => (
                <g key={i} transform={`rotate(${b.rot} ${b.cx} ${b.cy})`}>
                    <ellipse cx={b.cx} cy={b.cy} rx={b.rx} ry={b.ry} fill="url(#blisterGrad)" style={{ mixBlendMode: 'screen', opacity: 0.7 }} />
                    <ellipse cx={b.cx+3} cy={b.cy+3} rx={b.rx} ry={b.ry} fill="black" style={{ mixBlendMode: 'overlay', opacity: 0.3 }} />
                </g>
            ))}
            
            <path d={chipPath} fill="#5c3a1e" filter="url(#potatoNoise)" style={{ mixBlendMode: 'overlay', opacity: 0.5 }} />
            
            <g style={{ mixBlendMode: 'multiply', opacity: 0.6 }}>
                 {seasoning.map((s, i) => (
                     <circle key={`s-${i}`} cx={s.cx} cy={s.cy} r={s.r} fill="#3d2208" opacity={s.opacity} />
                 ))}
            </g>
            
            <path d={chipPath} fill="url(#burnEdge)" style={{ mixBlendMode: 'multiply' }} />
            <path d={chipPath} fill="url(#oilSheen)" style={{ mixBlendMode: 'soft-light' }} />
         </svg>

         {/* CONTENT OVERLAY - Centered in the Chip */}
         <div className="absolute inset-0 flex items-center justify-center p-12 md:p-20 z-20 transform translate-z-[20px]">
             <div ref={contentRef} className="text-center text-black">
                 
                 {/* Health Score */}
                 <div className="mb-4">
                     <div className="text-xs font-black uppercase tracking-[0.3em] opacity-80 text-stone-900">Health Score</div>
                     <div className="text-8xl font-black leading-none tracking-tighter scale-y-110 text-black drop-shadow-sm">{analysis.healthScore}</div>
                     <div className="text-xl font-serif italic font-bold opacity-100 mt-1 text-stone-900">
                         {analysis.healthScore > 75 ? 'Excellent' : analysis.healthScore > 40 ? 'Moderate' : 'Unhealthy'}
                     </div>
                 </div>

                 {/* Alert Tags - Styled to look like seasoning or stamps */}
                 {analysis.badIngredients.length > 0 && (
                    <div className="mb-6 flex flex-wrap justify-center gap-2">
                        {analysis.badIngredients.map((ing, i) => (
                            <span key={i} className="px-3 py-1 border-2 border-red-900/50 bg-white/20 rounded-full text-[10px] font-black uppercase tracking-wide text-red-950">
                                {ing}
                            </span>
                        ))}
                    </div>
                 )}

                 {/* Verdict */}
                 <p className="font-serif text-lg leading-tight font-bold mb-6 max-w-sm mx-auto opacity-100 text-stone-950">
                     "{analysis.verdict}"
                 </p>

                 {/* Stats Row */}
                 <div className="flex justify-center gap-8 border-t-2 border-black/10 pt-4 mx-auto max-w-[200px] border-dashed">
                     <div>
                         <div className="text-[9px] uppercase font-black opacity-70 tracking-widest text-stone-900">Sugar</div>
                         <div className="font-black text-xl text-black">{analysis.sugarContent}</div>
                     </div>
                     <div>
                         <div className="text-[9px] uppercase font-black opacity-70 tracking-widest text-stone-900">Price</div>
                         <div className="font-black text-xl text-black">{analysis.priceEstimate}</div>
                     </div>
                 </div>

             </div>
         </div>
      </div>
    </div>
  );
};
