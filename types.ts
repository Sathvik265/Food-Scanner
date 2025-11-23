
export enum ProductType {
    PACKET = 'PACKET',
    BOTTLE = 'BOTTLE',
    BOX = 'BOX',
    BAR = 'BAR',
    POUCH = 'POUCH'
}

export enum ProductTexture {
    FOIL = 'FOIL',         // Crinkly, shiny, metallic (Chips, Biscuits)
    LIQUID = 'LIQUID',     // Glossy, bubbly, translucent (Drinks)
    CARDBOARD = 'CARDBOARD', // Matte, fibrous (Boxes)
    CREAMY = 'CREAMY',     // Smooth, soft, opaque (Butter, Curd)
    WRAPPER = 'WRAPPER',   // Plastic/Foil hybrid (Chocolates)
    GRAINY = 'GRAINY'      // Rough, particulate (Spices, Salt)
}

export interface PredefinedProduct {
    id: string;
    name: string;
    type: ProductType;
    texture: ProductTexture;
    color: string; // Dominant color for liquid/bg
    accentColor?: string; // Darker/Secondary color for text
    icon: string; // Fallback
    image: string; // URL to real product image
}

export interface ComparisonMetric {
    name: string;
    currentValue: number;
    alternativeValue: number;
    unit: string;
}

export interface AlternativeProduct {
    name: string;
    reason: string; // Why is it better?
    price?: string;
    verdict_short: string;
    metrics: ComparisonMetric[];
}

export interface AnalysisResult {
    productName: string;
    healthScore: number; // 1-100
    sugarContent: string;
    additives: string[];
    badIngredients: string[];
    goodIngredients: string[];
    verdict: string; // Summary paragraph
    priceEstimate: string;
    groundingUrls?: string[];
    alternatives: {
        health: AlternativeProduct[];
        taste: AlternativeProduct[];
        price: AlternativeProduct[];
    };
}
