const OpenAI = require('openai');

// ── Category Intelligence Data ─────────────────────────────
const CATEGORY_DATA = {
  'Electronics': {
    baseScore: 78, competitionBase: 82, volatility: 0.7,
    cities: ['San Francisco', 'Seoul', 'Tokyo', 'Shenzhen', 'New York'],
    countries: ['USA', 'South Korea', 'Japan', 'China', 'USA'],
    priceMultiplier: 1.15,
  },
  'Fashion': {
    baseScore: 72, competitionBase: 75, volatility: 0.8,
    cities: ['New York', 'Paris', 'Milan', 'London', 'Tokyo'],
    countries: ['USA', 'France', 'Italy', 'UK', 'Japan'],
    priceMultiplier: 1.25,
  },
  'Health & Beauty': {
    baseScore: 81, competitionBase: 70, volatility: 0.5,
    cities: ['Los Angeles', 'London', 'Seoul', 'Sydney', 'Toronto'],
    countries: ['USA', 'UK', 'South Korea', 'Australia', 'Canada'],
    priceMultiplier: 1.20,
  },
  'Food & Beverage': {
    baseScore: 68, competitionBase: 65, volatility: 0.4,
    cities: ['New York', 'London', 'Singapore', 'Melbourne', 'São Paulo'],
    countries: ['USA', 'UK', 'Singapore', 'Australia', 'Brazil'],
    priceMultiplier: 1.10,
  },
  'Home & Living': {
    baseScore: 65, competitionBase: 68, volatility: 0.35,
    cities: ['Stockholm', 'Copenhagen', 'Amsterdam', 'Toronto', 'New York'],
    countries: ['Sweden', 'Denmark', 'Netherlands', 'Canada', 'USA'],
    priceMultiplier: 1.18,
  },
  'Sports & Fitness': {
    baseScore: 74, competitionBase: 72, volatility: 0.55,
    cities: ['Los Angeles', 'Amsterdam', 'Berlin', 'Sydney', 'Chicago'],
    countries: ['USA', 'Netherlands', 'Germany', 'Australia', 'USA'],
    priceMultiplier: 1.12,
  },
  'Gaming': {
    baseScore: 85, competitionBase: 88, volatility: 0.9,
    cities: ['Seoul', 'Tokyo', 'San Francisco', 'Stockholm', 'Los Angeles'],
    countries: ['South Korea', 'Japan', 'USA', 'Sweden', 'USA'],
    priceMultiplier: 1.08,
  },
  'Automotive': {
    baseScore: 60, competitionBase: 78, volatility: 0.3,
    cities: ['Detroit', 'Stuttgart', 'Shanghai', 'Tokyo', 'Dubai'],
    countries: ['USA', 'Germany', 'China', 'Japan', 'UAE'],
    priceMultiplier: 1.05,
  },
  'Pet Products': {
    baseScore: 77, competitionBase: 58, volatility: 0.45,
    cities: ['New York', 'London', 'Toronto', 'Sydney', 'Berlin'],
    countries: ['USA', 'UK', 'Canada', 'Australia', 'Germany'],
    priceMultiplier: 1.22,
  },
  'Education': {
    baseScore: 70, competitionBase: 62, volatility: 0.4,
    cities: ['Boston', 'London', 'Singapore', 'Toronto', 'Bangalore'],
    countries: ['USA', 'UK', 'Singapore', 'Canada', 'India'],
    priceMultiplier: 1.15,
  },
  'Finance & Fintech': {
    baseScore: 73, competitionBase: 80, volatility: 0.65,
    cities: ['New York', 'London', 'Singapore', 'Zurich', 'Dubai'],
    countries: ['USA', 'UK', 'Singapore', 'Switzerland', 'UAE'],
    priceMultiplier: 1.0,
  },
  'Other': {
    baseScore: 60, competitionBase: 60, volatility: 0.5,
    cities: ['New York', 'London', 'Tokyo', 'Berlin', 'Sydney'],
    countries: ['USA', 'UK', 'Japan', 'Germany', 'Australia'],
    priceMultiplier: 1.1,
  },
};

const MARKET_MULTIPLIERS = {
  'Gen Z (18-24)': { trend: 1.15, viral: 1.25, competition: 1.1 },
  'Millennials (25-40)': { trend: 1.1, viral: 1.05, competition: 1.15 },
  'Gen X (41-56)': { trend: 0.9, viral: 0.8, competition: 0.95 },
  'Boomers (57+)': { trend: 0.75, viral: 0.65, competition: 0.8 },
  'All Ages': { trend: 1.0, viral: 0.95, competition: 1.05 },
  'B2B': { trend: 0.85, viral: 0.7, competition: 1.2 },
};

// ── Utility ────────────────────────────────────────────────
const clamp = (val, min = 0, max = 100) => Math.round(Math.min(max, Math.max(min, val)));
const noise = (range) => (Math.random() - 0.5) * range;

// ── Rule-Based Engine ──────────────────────────────────────
function runRuleBasedEngine(product) {
  const { productName, category, targetMarket, price, description } = product;
  const cat = CATEGORY_DATA[category] || CATEGORY_DATA['Other'];
  const market = MARKET_MULTIPLIERS[targetMarket] || MARKET_MULTIPLIERS['All Ages'];

  // Price scoring: sweet spot analysis
  const priceFactor = price < 20 ? 0.9
    : price < 50 ? 1.05
    : price < 150 ? 1.1
    : price < 500 ? 1.0
    : price < 2000 ? 0.88
    : 0.75;

  // Keyword boost from name/description
  const text = `${productName} ${description || ''}`.toLowerCase();
  const trendKeywords = ['ai', 'smart', 'eco', 'sustainable', 'wireless', 'mini', 'pro', 'ultra', 'nano', 'bio'];
  const viralKeywords = ['viral', 'trending', 'limited', 'exclusive', 'unique', 'revolutionary', 'game-changer'];
  const keywordBoost = trendKeywords.filter(k => text.includes(k)).length * 2;
  const viralBoost = viralKeywords.filter(k => text.includes(k)).length * 3;

  // Trend Score
  const rawTrend = cat.baseScore * market.trend * priceFactor + keywordBoost + noise(8);
  const trendScore = clamp(rawTrend);

  // Viral Probability
  const viralRaw = trendScore * 0.5 + market.viral * 30 + viralBoost + noise(10);
  const viralProbability = viralRaw > 68 ? 'High' : viralRaw > 45 ? 'Medium' : 'Low';

  // Competition Score
  const rawComp = cat.competitionBase * market.competition + noise(10);
  const competitionScore = clamp(rawComp);

  // Risk Level
  const riskRaw = cat.volatility * 50 + (competitionScore / 5) + noise(10);
  const riskLevel = riskRaw > 60 ? 'Very High' : riskRaw > 40 ? 'High' : riskRaw > 25 ? 'Medium' : 'Low';

  // Suggested Price Range
  const margin = cat.priceMultiplier;
  const suggestedPriceMin = Math.round(price * 0.85);
  const suggestedPriceMax = Math.round(price * margin * 1.3);

  // Top Cities with demand scores
  const topCities = cat.cities.map((city, i) => ({
    city,
    country: cat.countries[i],
    demandScore: clamp(trendScore - i * 5 + noise(12)),
    growth: i === 0 ? '+32%' : i === 1 ? '+24%' : i === 2 ? '+18%' : i === 3 ? '+12%' : '+8%',
  }));

  const aiInsight = generateInsightText(productName, category, trendScore, viralProbability, riskLevel, competitionScore);

  return {
    trendScore,
    viralProbability,
    competitionScore,
    riskLevel,
    suggestedPriceMin,
    suggestedPriceMax,
    topCities,
    aiInsight,
    engineUsed: 'rule-based',
  };
}

function generateInsightText(name, category, trend, viral, risk, competition) {
  const momentum = trend > 75 ? 'strong upward momentum' : trend > 50 ? 'moderate growth trajectory' : 'cautious potential';
  const action = viral === 'High' ? 'Prioritize social media launch campaigns.' : viral === 'Medium' ? 'Test with targeted ads before scaling.' : 'Focus on niche communities first.';
  const riskNote = risk === 'Very High' || risk === 'High' ? 'Significant market volatility detected — hedge with smaller initial inventory.' : 'Market conditions appear stable for launch.';
  return `${name} shows ${momentum} in the ${category} sector with a competition index of ${competition}/100. ${action} ${riskNote}`;
}

// ── OpenAI Engine ──────────────────────────────────────────
async function runOpenAIEngine(product, fallbackResult) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const prompt = `You are TrendHunter AI, an expert e-commerce trend analyst. Analyze this product and return a JSON prediction.

Product: ${product.productName}
Category: ${product.category}
Target Market: ${product.targetMarket}
Price: $${product.price}
Description: ${product.description || 'N/A'}

Return ONLY valid JSON with this exact structure (no markdown, no extra text):
{
  "trendScore": <0-100 integer>,
  "viralProbability": "<Low|Medium|High>",
  "competitionScore": <0-100 integer>,
  "riskLevel": "<Low|Medium|High|Very High>",
  "suggestedPriceMin": <number>,
  "suggestedPriceMax": <number>,
  "topCities": [
    {"city": "<name>", "country": "<name>", "demandScore": <0-100>, "growth": "<+X%>"},
    {"city": "<name>", "country": "<name>", "demandScore": <0-100>, "growth": "<+X%>"},
    {"city": "<name>", "country": "<name>", "demandScore": <0-100>, "growth": "<+X%>"},
    {"city": "<name>", "country": "<name>", "demandScore": <0-100>, "growth": "<+X%>"},
    {"city": "<name>", "country": "<name>", "demandScore": <0-100>, "growth": "<+X%>"}
  ],
  "aiInsight": "<2-3 sentence strategic insight about this product's market potential, key risks, and recommended action>"
}`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7,
    max_tokens: 700,
    response_format: { type: 'json_object' },
  });

  const parsed = JSON.parse(completion.choices[0].message.content);

  // Validate & merge with fallback
  return {
    trendScore: clamp(parsed.trendScore ?? fallbackResult.trendScore),
    viralProbability: ['Low', 'Medium', 'High'].includes(parsed.viralProbability)
      ? parsed.viralProbability : fallbackResult.viralProbability,
    competitionScore: clamp(parsed.competitionScore ?? fallbackResult.competitionScore),
    riskLevel: ['Low', 'Medium', 'High', 'Very High'].includes(parsed.riskLevel)
      ? parsed.riskLevel : fallbackResult.riskLevel,
    suggestedPriceMin: parsed.suggestedPriceMin ?? fallbackResult.suggestedPriceMin,
    suggestedPriceMax: parsed.suggestedPriceMax ?? fallbackResult.suggestedPriceMax,
    topCities: Array.isArray(parsed.topCities) && parsed.topCities.length === 5
      ? parsed.topCities : fallbackResult.topCities,
    aiInsight: parsed.aiInsight ?? fallbackResult.aiInsight,
    engineUsed: 'openai',
  };
}

// ── Main Export ────────────────────────────────────────────
async function analyzeProduct(product) {
  const start = Date.now();
  const ruleBased = runRuleBasedEngine(product);

  let result = ruleBased;
  if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
    try {
      result = await runOpenAIEngine(product, ruleBased);
    } catch (err) {
      console.warn('⚠️  OpenAI failed, using rule-based engine:', err.message);
      result = { ...ruleBased };
    }
  }

  result.processingTime = Date.now() - start;
  return result;
}

module.exports = { analyzeProduct };
