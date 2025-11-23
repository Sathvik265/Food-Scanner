import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { AnalysisResult } from "../types";

// Helper to convert file to base64
export const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = reader.result as string;
            // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
            const base64Data = base64String.split(',')[1];
            resolve({
                inlineData: {
                    data: base64Data,
                    mimeType: file.type,
                },
            });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
};

export const analyzeProductWithGemini = async (
    productName?: string,
    imageFile?: File
): Promise<AnalysisResult> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const modelId = 'gemini-2.5-flash'; 
    
    let contents: any[] = [];
    
    if (imageFile) {
        const imagePart = await fileToGenerativePart(imageFile);
        contents.push(imagePart);
        contents.push({ text: "Identify this Indian packaged food product from the image. If the image is unclear, describe what you see. Then perform the analysis below." });
    } else if (productName) {
        contents.push({ text: `Analyze the Indian packaged food product: "${productName}".` });
    }

    const prompt = `
    You are an expert Indian nutritionist and consumer advocate helping a user decide if they should buy a product.
    
    Step 1: Use Google Search to find the real market price in India (INR) and the exact nutritional information per 100g/ml for "${productName || 'the product in the image'}".
    Step 2: Analyze the ingredients for health risks (High Sugar, Palm Oil, Maida, Sodium).
    Step 3: Recommend better alternatives available in India based on Health, Taste, and Price.

    Strictly output ONLY valid JSON. No markdown.

    JSON Structure:
    {
        "productName": "Official Product Name",
        "healthScore": number (1-100, where 100 is extremely healthy like raw veggies, and 10 is sugary soda),
        "sugarContent": "string (e.g., '11g per 100ml - High')",
        "additives": ["string (E-numbers or chemical names)"],
        "badIngredients": ["string (e.g. Palm Oil, High Fructose Corn Syrup)"],
        "goodIngredients": ["string (e.g. Whole Wheat, Milk Solids)"],
        "verdict": "string (2-3 sentences summary on why to avoid or buy)",
        "priceEstimate": "string (e.g. '₹40 for 200ml')",
        "alternatives": {
            "health": [
                {
                    "name": "Healthier Brand Name",
                    "reason": "Briefly why it is healthier (e.g. 'No Palm Oil, Jaggery based')",
                    "price": "₹Price",
                    "verdict_short": "Much Healthier",
                    "metrics": [
                        { "name": "Sugar", "currentValue": number, "alternativeValue": number, "unit": "g" },
                        { "name": "Protein", "currentValue": number, "alternativeValue": number, "unit": "g" }
                    ]
                }
            ],
            "taste": [
                 {
                    "name": "Tastier Brand Name",
                    "reason": "Why it tastes better or is similar but better quality",
                    "price": "₹Price",
                    "verdict_short": "Premium Taste",
                    "metrics": [
                         { "name": "Cocoa %", "currentValue": number, "alternativeValue": number, "unit": "%" }
                         // Use relevant metric for the product category
                    ]
                }
            ],
            "price": [
                 {
                    "name": "Cheaper Brand Name",
                    "reason": "Value for money proposition",
                    "price": "₹Price",
                    "verdict_short": "Save Money",
                    "metrics": [
                         { "name": "Price/100g", "currentValue": number, "alternativeValue": number, "unit": "₹" }
                    ]
                }
            ]
        }
    }

    If the product is unknown, set "productName": "Unknown" and "verdict": "Could not identify. Please try again."
    `;

    contents.push({ text: prompt });

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: modelId,
            contents: contents,
            config: {
                tools: [{ googleSearch: {} }], 
                temperature: 0.3, 
            },
        });

        let text = response.text || "{}";
        text = text.replace(/```json/g, '').replace(/```/g, '').trim();
        const data = JSON.parse(text);
        
        const groundingUrls = response.candidates?.[0]?.groundingMetadata?.groundingChunks
            ?.map((chunk: any) => chunk.web?.uri)
            .filter((uri: string) => !!uri) || [];

        return {
            ...data,
            groundingUrls
        };

    } catch (error) {
        console.error("Gemini Analysis Failed", error);
        throw new Error("Failed to analyze product. Please try again.");
    }
};