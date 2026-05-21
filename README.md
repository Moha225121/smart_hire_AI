# SmartHire AI - High-Fidelity Static Prototype

SmartHire AI is an interactive, high-fidelity static single-page application (SPA) prototype for an AI-powered digital recruitment agency. It connects job seekers with employers and integrates multiple simulated AI operations.

## Key Features

1. **Bilingual Support (RTL/LTR):** Arabic by default with a complete Right-to-Left (RTL) layout, plus a dynamic English (LTR) toggle.
2. **AI CV Parser & Diagnostics:** Upload zone with interactive "AI scanning" progress that extracts skills, computes resume quality scores, identifies missing credentials, and lists career recommendations.
3. **AI Job Matching Engine:** Calculates precise candidate-to-vacancy fit percentages and details alignment (matched vs. missing skills).
4. **AI Job Description Generator:** Formulates complete descriptions, responsibilities, and salaries automatically based on job titles.
5. **AI Spam & Fraud Sentinel:** Auto-detects fake listings (abnormal salary scales) and duplicate posts in the Admin Dashboard.
6. **Smart Chatbot Assistant:** Context-aware helper with presets answering interview prep, resume advice, and drafting technical questions.
7. **Admin Dashboard:** Global metrics tracking, security alerts log, and enrollment velocity graphs.

## Files Structure

- `index.html`: Unified DOM structuring the views.
- `styles.css`: CSS stylesheet containing colors, grid/flex tokens, scan line animations, and responsive utilities.
- `app.js`: Local state manager, translations dictionary, search queries parser, and feature simulators.

## How to Run

1. Clone this repository:
   ```bash
   git clone https://github.com/Moha225121/smart_hire_AI.git
   ```
2. Open `index.html` in any web browser to run the static prototype. No server or complex build tools required!
