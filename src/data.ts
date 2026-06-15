import { Article, Trade, EBook, Backtest } from './types';

// Helper to generate distinct dates distributed beautifully backwards from June 15, 2026
const getPostDateString = (index: number, hoursOffsetPerUnit: number): { dateStr: string; textStr: string } => {
  const baseTime = new Date('2026-06-15T12:00:00Z').getTime();
  const dateObj = new Date(baseTime - index * hoursOffsetPerUnit * 60 * 60 * 1000);
  const dateStr = dateObj.toISOString().split('T')[0];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const textStr = `${months[dateObj.getMonth()]} ${dateObj.getDate()}, ${dateObj.getFullYear()}`;
  return { dateStr, textStr };
};

// Generates 100 highly professional educational articles
export const BLOG_POSTS: Article[] = Array.from({ length: 100 }, (_, i) => {
  const index = i + 1;
  const { textStr } = getPostDateString(i, 6); // distributed every 6 hours
  const categories = ['Market Structure', 'Risk Management', 'Trading Psychology'];
  const category = categories[i % categories.length];
  
  const topics = [
    {
      title: `The Anatomy of a Liquidity Sweep: Stage ${index}`,
      excerpt: `Unveiling the structural shifts and liquidity sweeps that occur around the session opens. Learn to spot institutional footprints with clinical accuracy in setup #${index}.`,
      content: `Let's break down setup #${index} under advanced session mechanics. Price swept the prior consolidation high near critical supply pools, causing a rapid redistribution phase on the M5 grid. Discover why 95% of retail traders failed at this pivot and how we locked in our entry points with flawless execution.`
    },
    {
      title: `Statistical Probability & The 1:3 RR Mandate: Class ${index}`,
      excerpt: `Why winrate is secondary to risk expectancy. A comprehensive examination of the mathematical models supporting long-term profitability in gold trading.`,
      content: `In mathematical class #${index}, we analyse the expectancy formula. By keeping a minimum 1:3 Risk-to-Reward ratio, you only need to be right 25% of the time to break even. We detail how our standardized 0.5% risk rule guarantees absolute protection against market drawdown cycles.`
    },
    {
      title: `Clinical Discipline and the Psychology of Gold Scalping: Profile ${index}`,
      excerpt: `Overcoming emotional bias and executing trading setups with machine-like dedication. Master the cognitive mechanics of lower timeframe trading.`,
      content: `Psychological profile #${index} focuses on structural isolation. Moving to the lower timeframes (M5/M1) increases frequency but also amplifies cognitive load. Learn the professional routine used by Kara FX to filter out market noise and maintain extreme focus during high-impact sessions.`
    }
  ];

  const matchedTopic = topics[i % topics.length];

  return {
    id: String(index),
    title: matchedTopic.title,
    excerpt: matchedTopic.excerpt,
    content: matchedTopic.content + `\n\nContinuing with section ${index}, always verify the confluence of institutional demand blocks, Asian session extremes, and the prevailing long-term daily bias. Never execute a trade without precise pre-calculated risk limits.`,
    category,
    date: textStr,
    readingTime: `${6 + (i % 8)} min`
  };
});

// Generates 100 detailed gold scalping trades in the trading journal
export const TRADES: Trade[] = Array.from({ length: 100 }, (_, i) => {
  const index = i + 1;
  const { dateStr } = getPostDateString(i, 12); // distributed every 12 hours
  const result: 'Win' | 'Loss' = i % 3 === 0 ? 'Loss' : 'Win';
  const type: 'Long' | 'Short' = i % 2 === 0 ? 'Short' : 'Long';
  const session = i % 3 === 0 ? 'New York' : (i % 3 === 1 ? 'London' : 'Asia');
  
  // Vary prices realistically between $2300 and $2450
  const entryBase = 2300 + (i * 1.5) % 150;
  const scale = type === 'Long' ? 1 : -1;
  const rrValue = 2.5 + (i % 4) * 0.5; // RR ranges from 2.5R to 4.0R
  
  const entry = entryBase.toFixed(2);
  const sl = (entryBase - scale * 2.5).toFixed(2);
  const tp = (entryBase + scale * 2.5 * rrValue).toFixed(2);
  const rr = `1:${rrValue.toFixed(1)}`;

  const lessons = [
    `Swept prior London session highs in NYC open. Reversal entry off the M5 supply mitigation block. Clear execution of the core rule.`,
    `Demand zone retest after clean commercial sweep of Asia lows. Momentum shift confirmed on high volume. Re-entry on return block.`,
    `Standard protocol attempted, but stopped out due to sudden high-impact macroeconomic news spikes. Handled risk tightly at max 0.5% limit.`,
    `A flawless Asian range consolidation expansion breakout. Caught early displacement up into commercial liquidity pools.`
  ];

  return {
    id: String(index),
    pair: 'XAU/USD',
    type,
    entry,
    sl,
    tp,
    rr,
    result,
    date: dateStr,
    session,
    lesson: lessons[i % lessons.length]
  };
});

// Generates 100 volumes or chapters of "The Probability Engine" ebook collection
export const EBOOKS: EBook[] = Array.from({ length: 100 }, (_, i) => {
  const index = i + 1;
  const categories = ['Premium Strategy', 'Psychology', 'Risk Management', 'Live Playbook'];
  const category = categories[i % categories.length];
  
  const thumbImages = [
    'https://images.unsplash.com/photo-1611974717482-411a7629633e?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1642390098562-f73fdb23b8c3?auto=format&fit=crop&q=80&w=800'
  ];

  return {
    id: String(index),
    title: `The Probability Engine: Volume ${index}`,
    description: `A masterclass syllabus chapter dedicated to lower timeframe gold execution frameworks. Unlocking professional level ${index} statistical setups.`,
    category,
    image: thumbImages[i % thumbImages.length]
  };
});

// Generates 100 backtest scenarios representing statistical evaluations
export const BACKTESTS: Backtest[] = Array.from({ length: 100 }, (_, i) => {
  const index = i + 1;
  const strategies = ['M5 Liquidity Sweep', 'Order Block Rebound', 'Structure Shift', 'Asian Range Breakout'];
  const strategy = strategies[i % strategies.length];
  const winRates = ['72.4%', '68.1%', '75.3%', '64.5%'];
  const winRate = winRates[i % winRates.length];
  const totalTrades = 100 + i * 15;
  const resultPercent = (15 + (i * 3) % 200);
  
  return {
    id: String(index),
    strategy,
    pair: 'XAU/USD',
    winRate,
    totalTrades,
    result: `+${resultPercent}% Return`
  };
});
