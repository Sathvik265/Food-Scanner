# DesiScan - Smart Food Analyzer 🇮🇳

**DesiScan** is an AI-powered web application designed to help Indian consumers make smarter food choices. It analyzes packaged food products—identifying hidden sugars, palm oil, and maida—and suggests healthier, tastier, or cheaper alternatives using the Google Gemini API.

The application features a unique **skeuomorphic UI** with interactive 3D elements and procedurally generated graphics (like the dynamic "Chip Card").

![DesiScan Hero Image](https://via.placeholder.com/1200x600.png?text=DesiScan+App+Preview)

---

## 🚀 Key Features

### 1. AI-Powered Analysis
DesiScan leverages **Google's Gemini 2.5 Flash model** to perform real-time analysis.
*   **Input:** Accepts product names or image uploads (front/back of packs).
*   **OCR & Search:** Reads ingredient labels and cross-references nutritional data with Google Search grounding.
*   **Verdict:** Generates a Health Score (1-100), identifies "Good" vs. "Bad" ingredients, and provides a localized verdict.

### 2. Skeuomorphic & Procedural Design
Unlike flat material design apps, DesiScan mimics real-world textures:
*   **Interactive 3D Cards:** Cans, packets, and boxes that tilt and rotate based on mouse movement.
*   **Procedural Chip Generation:** The **ChipAnalysisCard** component generates a unique, organic potato chip SVG shape using mathematical noise and curves every time it loads. It scales dynamically to fit the analysis text inside the chip.
*   **Dynamic Textures:** The result view adapts its background texture (Crinkled Foil, Glossy Liquid, Matte Cardboard) based on the product type.

### 3. Smart Swaps (Alternatives)
The app doesn't just criticize; it offers solutions.
*   **Health Swaps:** Lower sugar/fat options (e.g., replacing Thums Up with Coconut Water).
*   **Taste Swaps:** Better quality ingredients with similar flavor profiles.
*   **Price Swaps:** Budget-friendly alternatives.
*   **Comparison Charts:** Visual bar charts comparing key metrics (Sugar, Protein, Price) between the scanned item and the alternative.

---

## 📸 Application Screenshots

### 1. Home Screen & Product Grid
Users are greeted with a search bar and a grid of popular Indian products. The cards are 3D models constructed from CSS and HTML, offering realistic depth.

![Home Screen](https://via.placeholder.com/800x450.png?text=Home+Screen+-+3D+Product+Grid)

### 2. The "Chip" Analysis View
When analyzing a packet (like Lays), the result is rendered *inside* a procedurally generated potato chip.
*   **Visuals:** Realistic grease stains, burn marks, blisters, and seasoning specs.
*   **Data:** Health score and verdict are tattooed onto the chip surface.

![Chip Analysis](https://via.placeholder.com/800x450.png?text=Procedural+Chip+Analysis+Card)

### 3. Detailed Reports & Alternatives
For other products (Boxes/Bottles), a textured report card is shown. Users can toggle between Health, Taste, and Price tabs to see comparative bar charts.

![Alternatives View](https://via.placeholder.com/800x450.png?text=Detailed+Report+and+Comparisons)

---

## 🛠 Tech Stack

*   **Frontend:** React 19, TypeScript
*   **Styling:** Tailwind CSS (Heavy use of gradients, box-shadows, and clip-paths for skeuomorphism)
*   **AI & Data:** @google/genai (Gemini 2.5 Flash), Google Search Grounding
*   **Visualization:** Recharts (for comparison metrics)
*   **Icons:** Lucide React

---

## 🧠 How It Works (Under the Hood)

1.  **Trigger:** User selects a "Popular Product" (simulated backend cache) or searches/uploads a file.
2.  **Gemini Call:**
    *   The app constructs a prompt asking Gemini to act as an Indian Nutritionist.
    *   It requests strictly formatted JSON output containing health scores, ingredient lists, and specific alternative recommendations.
3.  **Rendering:**
    *   **If Packet/Chips:** The `ChipAnalysisCard` calculates a random SVG path with "crinkle" sine waves and "blister" ellipses to create a unique chip shape that fits the text.
    *   **If Bottle/Box:** The `AnalysisView` applies CSS `mix-blend-mode` overlays to simulate glass reflection or cardboard texture.

---

## 📦 Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up your API Key:
    *   Create a `.env` file.
    *   Add `API_KEY=your_google_genai_api_key`.
4.  Run the development server:
    ```bash
    npm start
    ```

---

> **Note:** This app is a demo of "High-Fidelity" UI combined with Generative AI. The nutritional data for the "Popular Products" is hardcoded for demonstration speed, while the Search/Upload feature uses live AI analysis.
