import { motion } from 'framer-motion';
import { Target, Shield, Zap, TrendingUp, HelpCircle } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: <Target className="text-primary" size={32} />,
      title: 'Probability Architecture',
      description: 'We do not forecast the future. We map statistical distributions across thousands of historic trials to secure a crystal-clear edge.'
    },
    {
      icon: <Shield className="text-primary" size={32} />,
      title: 'Drawdown Defense',
      description: 'Capital preservation rules supreme. Our default parameter isolates risk to a maximum of 0.5% of equity per M5 setup.'
    },
    {
      icon: <Zap className="text-primary" size={32} />,
      title: 'Precision Extraction',
      description: 'We trade highly volatile commercial pools on XAU/USD. Our execution targets a rapid, dry 1:3 Reward-to-Risk ratio.'
    }
  ];

  const milestones = [
    { year: '2022', title: 'The Genesis Frame', text: 'Kara FX was established, discarding predictive indicators to focus purely on raw order block mitigation.' },
    { year: '2023', title: 'M5 Paradigm Shift', yearStyle: 'text-primary', text: 'Optimized the systematic liquidity sweep triggers exclusively for gold (XAU/USD).' },
    { year: '2024', title: 'Prop Firm Conquest', text: 'Successfully passed multiple global prop firm metrics utilizing our strict 0.5% leverage rules.' },
    { year: '2026', title: 'The Probability Engine', yearStyle: 'text-yellow-500 font-bold', text: 'Released the ultimate standalone lower timeframe scalp manual for pro students.' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pt-32 pb-24 max-w-7xl mx-auto px-4"
    >
      {/* Hero Section */}
      <div className="relative text-center max-w-3xl mx-auto mb-20">
        <span className="text-primary text-xs uppercase font-mono font-bold tracking-widest bg-primary-soft px-4 py-2 rounded-full mb-6 inline-block">
          MEET THE ARCHITECT
        </span>
        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
          Systematic, Dry, and <span className="text-primary">Clinical.</span>
        </h1>
        <p className="text-text-secondary text-lg md:text-xl font-light leading-relaxed">
          Kara FX was built out of frustration with retail-based trading systems. We teach retail traders to think, calculate, and execute like commercial market liquidity providers.
        </p>
      </div>

      {/* Profile Card and Stats */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/10 rounded-[32px] transform rotate-3" />
          <div className="relative bg-white border border-gray-100 p-8 rounded-[32px] shadow-xl flex flex-col justify-between min-h-[400px]">
             <div>
               <div className="inline-flex items-center space-x-2 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-mono font-bold uppercase mb-6">
                 Institutional Speculator
               </div>
               <h2 className="text-3xl font-bold mb-4">Kara Family & Speculators</h2>
               <p className="text-text-secondary leading-relaxed mb-6 font-light">
                 Operating from Asia, we specialize in high-frequency M5 order flow execution specifically on high-beta resources like XAU/USD. Our models rely on London/NYC session opens to capture raw volatility.
               </p>
             </div>
             
             <div className="border-t border-gray-100 pt-6 flex items-center justify-between">
               <div>
                  <span className="text-xs text-gray-400 block font-mono uppercase">Official contact</span>
                  <span className="text-sm font-semibold text-text-primary">salmanalhidamkara666@gmail.com</span>
               </div>
               <div className="w-12 h-12 bg-primary-soft text-primary rounded-full flex items-center justify-center">
                  <TrendingUp size={20} />
               </div>
             </div>
          </div>
        </div>

        <div className="space-y-8">
           <h3 className="text-3xl font-bold text-text-primary">The Core Methodology</h3>
           <p className="text-text-secondary leading-relaxed font-light">
             Traditional trading teaches you to predict where the next candle is heading using moving averages and RSI. These are lagging retail sirens. We look at raw supply imbalances, order flow mitigation blocks, and the crucial element of **Time & Session**.
           </p>
           
           <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <span className="text-3xl font-black text-primary font-mono block mb-1">0.5%</span>
                <span className="text-xs text-gray-500 font-mono tracking-wider uppercase font-bold">Max Risk Rule</span>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <span className="text-3xl font-black text-primary font-mono block mb-1">1:3.0</span>
                <span className="text-xs text-gray-500 font-mono tracking-wider uppercase font-bold text-ellipsis overflow-hidden whitespace-nowrap block">Target Escort Ratio</span>
              </div>
           </div>
        </div>
      </div>

      {/* Values Block */}
      <div className="mb-28">
        <h3 className="text-3xl font-bold text-center mb-16">Architectural Tenets</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((val, idx) => (
            <div key={idx} className="bg-white p-8 rounded-premium border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="mb-6">{val.icon}</div>
              <h4 className="text-xl font-bold mb-3">{val.title}</h4>
              <p className="text-text-secondary text-sm leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Milestone/Timeline Block */}
      <div className="bg-gray-50 rounded-[48px] p-12 md:p-20 border border-gray-100">
         <h3 className="text-3xl font-bold text-center mb-16">The Evolution Trace</h3>
         <div className="relative border-l border-gray-200 ml-4 md:ml-32 space-y-12">
            {milestones.map((item, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12 group">
                 <div className="absolute -left-3 size-6 bg-white border-4 border-primary rounded-full group-hover:bg-primary transition-colors" />
                 <div className="grid md:grid-cols-4 gap-4">
                    <span className={`text-2xl font-mono font-black ${item.yearStyle || 'text-gray-400'}`}>{item.year}</span>
                    <div className="md:col-span-3">
                       <h4 className="text-lg font-bold text-text-primary mb-1">{item.title}</h4>
                       <p className="text-text-secondary text-sm leading-relaxed font-light">{item.text}</p>
                    </div>
                 </div>
              </div>
            ))}
         </div>
      </div>
    </motion.div>
  );
}
