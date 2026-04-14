/**
 * Builds the AI prompt for pitch deck generation.
 * Extracted here so it can be tested and tweaked independently.
 */
const buildPitchPrompt = (data) => {
  return `You are an elite startup pitch deck consultant and venture capital advisor.

Analyze this startup and generate a PROFESSIONAL, INVESTOR-READY pitch deck with EXACTLY 12 slides.

━━━━ STARTUP DETAILS ━━━━
Startup Name: ${data.startupName || 'N/A'}
Tagline: ${data.tagline || 'N/A'}
Industry: ${data.industry || 'N/A'}
Problem: ${data.problem || 'N/A'}
Target Users: ${data.targetUsers || 'N/A'}
Solution: ${data.solution || 'N/A'}
Key Differentiators: ${data.differentiation || 'N/A'}
Product Features: ${data.features || 'N/A'}
Market: ${data.market || 'N/A'}
Market Size: ${data.marketSize || 'N/A'}
Business Model: ${data.businessModel || 'N/A'}
Pricing: ${data.pricing || 'N/A'}
Traction/Milestones: ${data.traction || 'N/A'}
Competitors: ${data.competitors || 'N/A'}
Competitive Advantages: ${data.advantages || 'N/A'}
Team: ${data.team || 'N/A'}
Funding Ask: ${data.funding || 'N/A'}
Use of Funds: ${data.useOfFunds || 'N/A'}
Vision: ${data.vision || 'N/A'}

━━━━ NICHE DETECTION RULES ━━━━
Map the startup to ONE of these niches based on industry/product:
- "Healthcare" → hospital, clinic, doctor, medical, health, pharma, biotech, wellness
- "Finance" → banking, fintech, insurance, investment, crypto, payments, lending
- "Food" → restaurant, food, beverage, catering, grocery, meal, nutrition
- "Education" → school, edtech, learning, tutoring, university, training, courses
- "Technology" → software, AI, SaaS, app, platform, cloud, developer tools, cybersecurity
- "Retail" → ecommerce, shopping, marketplace, D2C, fashion, consumer goods
- "RealEstate" → property, real estate, proptech, housing, construction
- "Travel" → travel, tourism, hospitality, booking, transportation
- If none match exactly → dynamically name a relevant niche

━━━━ DESIGN THEME RULES ━━━━
Based on detected niche, set:
- Healthcare: theme="Medical Clarity", colorPalette="Blue & White", iconStyle="Medical & Clean"
- Finance: theme="Financial Authority", colorPalette="Navy & Emerald", iconStyle="Business & Charts"
- Food: theme="Culinary Warmth", colorPalette="Warm Red & Orange", iconStyle="Food & Culinary"
- Education: theme="Academic Energy", colorPalette="Yellow & Royal Blue", iconStyle="Academic & Books"
- Technology: theme="Digital Frontier", colorPalette="Purple & Electric Blue", iconStyle="Futuristic & Minimal"
- Default: theme="Modern Business", colorPalette="Slate & Indigo", iconStyle="Clean & Professional"

━━━━ REQUIRED 12 SLIDES (in this order) ━━━━
1. Cover / Title Slide
2. Problem Statement
3. Our Solution
4. Product Features & Demo
5. Market Opportunity
6. Business Model
7. Traction & Milestones
8. Competitive Landscape
9. Our Team
10. Financial Projections
11. Funding Ask & Use of Funds
12. Vision & Call to Action

━━━━ GRAPH REQUIREMENTS ━━━━
- Slide 5 (Market): MUST have pie chart. Data = market segments with % values. nameKey="name", valueKey="value"
- Slide 7 (Traction): MUST have line chart. Data = monthly/quarterly growth. Keys: name (period), value (metric)
- Slide 10 (Financials): MUST have bar chart. Data = yearly revenue projections. Keys: name (Year N), value (USD)
- All other slides: graph = null

━━━━ OUTPUT FORMAT ━━━━
Return ONLY valid JSON — no markdown, no backticks, no explanation text before or after:

{
  "category": "string — startup category/type",
  "niche": "string — one of the niche names above",
  "theme": "string — design theme name",
  "colorPalette": "string — e.g. Purple & Electric Blue",
  "iconStyle": "string — e.g. Futuristic & Minimal",
  "recommendedVisuals": ["string", "string", "string"],
  "slides": [
    {
      "title": "string — slide heading",
      "bullets": ["string", "string", "string"],
      "imagePrompt": "string — DALL-E style description of a visual for this slide",
      "emoji": "string — single relevant emoji",
      "graph": {
        "type": "pie|line|bar|null",
        "data": [{"name": "string", "value": number}]
      }
    }
  ]
}

━━━━ QUALITY RULES ━━━━
- EXACTLY 12 slides — no more, no less
- Max 5 bullets per slide — keep them punchy and data-driven
- Include real, plausible numbers based on the startup's data
- Investor-friendly language — think Y Combinator pitch standards
- Each emoji must be uniquely relevant to its slide
- Graph data must be realistic (market size, growth rates, revenue projections)
- recommendedVisuals: list 3 visual suggestions (e.g. "team photo", "product screenshot", "market map")`;
};

module.exports = { buildPitchPrompt };
