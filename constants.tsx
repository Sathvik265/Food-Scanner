
import { PredefinedProduct, ProductType, ProductTexture, AnalysisResult } from './types';

// Using high-quality representative images that are reliable
export const POPULAR_PRODUCTS: PredefinedProduct[] = [
    {
        id: '3',
        name: 'Thums Up',
        type: ProductType.BOTTLE, // Renders as a Can
        texture: ProductTexture.LIQUID,
        color: '#b91c1c',
        accentColor: '#7f1d1d',
        icon: '🥤',
        image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80' 
    },
    {
        id: '6',
        name: 'Lays Classic',
        type: ProductType.PACKET, // Renders as a Packet
        texture: ProductTexture.FOIL,
        color: '#facc15',
        accentColor: '#a16207',
        icon: '🥔',
        // Updated to a clean front-facing packet image suitable for the tearing animation
        image: 'https://m.media-amazon.com/images/I/81S67A+sWLL.jpg'
    },
    {
        id: '7',
        name: 'Dark Fantasy',
        type: ProductType.BOX, // Renders as a 3D Box
        texture: ProductTexture.CARDBOARD,
        color: '#3f2c22',
        accentColor: '#78350f',
        icon: '🍪',
        image: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=600&q=80' 
    }
];

// Simulating a Backend Database for the predefined products
export const CACHED_ANALYSIS: Record<string, AnalysisResult> = {
    'Thums Up': {
        productName: "Thums Up",
        healthScore: 12,
        sugarContent: "11g per 100ml (High)",
        additives: ["E150d (Caramel Color)", "E338 (Phosphoric Acid)", "Caffeine"],
        badIngredients: ["High Sugar", "Caffeine", "Artificial Color"],
        goodIngredients: [],
        verdict: "Essentially liquid candy. Contains very high sugar and caffeine. Regular consumption can lead to insulin resistance and sleep disruption.",
        priceEstimate: "₹40 for 750ml",
        alternatives: {
            health: [
                {
                    name: "Coconut Water",
                    reason: "Natural electrolytes, zero added sugar.",
                    price: "₹50",
                    verdict_short: "Nature's Drink",
                    metrics: [{ name: "Sugar", currentValue: 11, alternativeValue: 2, unit: "g" }]
                }
            ],
            taste: [
                {
                    name: "Diet Coke",
                    reason: "Similar strong cola taste but zero sugar.",
                    price: "₹40",
                    verdict_short: "Zero Sugar",
                    metrics: [{ name: "Sugar", currentValue: 11, alternativeValue: 0, unit: "g" }]
                }
            ],
            price: [
                {
                    name: "Lime Soda (Homemade)",
                    reason: "Extremely cheap and refreshing.",
                    price: "₹10",
                    verdict_short: "Cheap & Fresh",
                    metrics: [{ name: "Cost", currentValue: 40, alternativeValue: 10, unit: "₹" }]
                }
            ]
        }
    },
    'Lays Classic': {
        productName: "Lays Classic Salted",
        healthScore: 25,
        sugarContent: "1g per 100g (Low)",
        additives: ["Silicon Dioxide (Anti-caking)"],
        badIngredients: ["Palm Oil", "High Sodium", "Simple Carbs"],
        goodIngredients: ["Potato (Base vegetable)"],
        verdict: "Classic deep-fried calories. While it has simple ingredients, the combination of Palmolein oil and high salt makes it inflammatory and calorie-dense.",
        priceEstimate: "₹20 for 50g",
        alternatives: {
            health: [
                {
                    name: "Popcorn (Homemade)",
                    reason: "Whole grain, high fiber, lower fat.",
                    price: "₹10",
                    verdict_short: "High Fiber",
                    metrics: [{ name: "Fat", currentValue: 35, alternativeValue: 5, unit: "g" }]
                }
            ],
            taste: [
                {
                    name: "Too Yumm! Baked",
                    reason: "Baked not fried, retaining crunch.",
                    price: "₹20",
                    verdict_short: "Baked",
                    metrics: [{ name: "Fat", currentValue: 35, alternativeValue: 15, unit: "g" }]
                }
            ],
            price: [
                {
                    name: "Local Banana Chips",
                    reason: "Often fried in Coconut oil (better than Palm).",
                    price: "₹15",
                    verdict_short: "Fresh Fried",
                    metrics: [{ name: "Price", currentValue: 20, alternativeValue: 15, unit: "₹" }]
                }
            ]
        }
    },
    'Dark Fantasy': {
        productName: "Dark Fantasy Choco Fills",
        healthScore: 18,
        sugarContent: "38g per 100g (Very High)",
        additives: ["E322 (Lecithin)", "E503 (Raising Agent)", "Artificial Flavors"],
        badIngredients: ["Refined Wheat Flour (Maida)", "Sugar", "Hydrogenated Vegetable Fat", "Invert Syrup"],
        goodIngredients: ["Cocoa Solids"],
        verdict: "A dessert disguised as a biscuit. The primary ingredients are Maida, Sugar, and unhealthy fats. It's an energy-dense, nutrient-poor treat.",
        priceEstimate: "₹40 for 75g",
        alternatives: {
            health: [
                {
                    name: "Dark Chocolate (70%)",
                    reason: "Lower sugar, antioxidants from cocoa.",
                    price: "₹80",
                    verdict_short: "Antioxidant Rich",
                    metrics: [{ name: "Sugar", currentValue: 38, alternativeValue: 20, unit: "g" }]
                }
            ],
            taste: [
                {
                    name: "Oat & Chocolate Cookie",
                    reason: "Fiber from oats helps regulate blood sugar.",
                    price: "₹50",
                    verdict_short: "More Fiber",
                    metrics: [{ name: "Fiber", currentValue: 2, alternativeValue: 8, unit: "g" }]
                }
            ],
            price: [
                {
                    name: "Parle-G",
                    reason: "Basic glucose biscuit, cheaper, slightly less fat.",
                    price: "₹5",
                    verdict_short: "Budget",
                    metrics: [{ name: "Price", currentValue: 40, alternativeValue: 5, unit: "₹" }]
                }
            ]
        }
    }
};
