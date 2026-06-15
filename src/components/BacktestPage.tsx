import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, TrendingUp, BarChart4, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { BACKTESTS } from '../data';

export default function BacktestPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const totalPages = Math.ceil(BACKTESTS.length / itemsPerPage);
  const currentItems = BACKTESTS.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = [
    { label: 'Cumulative Trials Engaged', value: '18,500' },
    { label: 'Long Term Average Win Rate', value: '70.8%' },
    { label: 'Average Growth per Series', value: '114.5%' },
    { label: 'Maximum Recorded Drawdown', value: '3.8%' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pt-32 pb-24 max-w-7xl mx-auto px-4"
    >
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-primary text-xs uppercase font-mono font-bold tracking-widest bg-primary-soft px-4 py-2 rounded-full mb-4 inline-block">
          ALGORITHMIC PROBABILITY
        </span>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Execution Stress-Tests</h1>
        <p className="text-text-secondary leading-relaxed font-light">
          Simulating raw systematic setups across years of gold history data. Here is the verified dataset detailing exactly 100 backtest runs of the M5 Liquidity Sweep protocol.
        </p>
      </div>

      {/* Aggregate Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white border border-gray-100 p-6 rounded-[24px] shadow-sm flex flex-col justify-between">
             <span className="text-xs font-mono uppercase text-gray-400 font-bold tracking-wider">{stat.label}</span>
             <span className="text-3xl font-black text-text-primary font-mono mt-3 mb-1">{stat.value}</span>
             <span className="text-xs text-primary font-semibold flex items-center">
               <CheckCircle2 size={12} className="mr-1" /> Verified model math
             </span>
          </div>
        ))}
      </div>

      {/* Dynamic Graph Placeholder */}
      <div className="bg-gradient-to-br from-gray-900 to-[#121824] text-white rounded-[32px] p-8 md:p-12 mb-16 relative overflow-hidden border border-gray-800">
         <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
         
         <div className="relative z-10 max-w-xl space-y-4">
            <span className="text-xs font-mono bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full uppercase font-bold tracking-widest">
              MONTE CARLO SIMULATOR
            </span>
            <h3 className="text-3xl font-bold leading-tight">The Equity Curve Under 5,000 Iterations</h3>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              Even in the worst mathematical sequences of consecutive losses, the M5 high-expectancy model limits drawdown with supreme defense.
            </p>
         </div>

         {/* Beautiful Mock SVG line representing systematic growth */}
         <div className="w-full h-48 mt-12 relative flex items-end">
            <svg className="w-full h-full text-primary" viewBox="0 0 1000 200" preserveAspectRatio="none">
               <defs>
                 <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0E9F6E" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#0E9F6E" stopOpacity="0" />
                 </linearGradient>
               </defs>
               {/* Grid lines */}
               <line x1="0" y1="50" x2="1000" y2="50" stroke="#1f2937" strokeDasharray="3 3" />
               <line x1="0" y1="100" x2="1000" y2="100" stroke="#1f2937" strokeDasharray="3 3" />
               <line x1="0" y1="150" x2="1000" y2="150" stroke="#1f2937" strokeDasharray="3 3" />
               
               {/* Area */}
               <path d="M 0 170 Q 150 160 250 130 T 400 90 T 550 110 T 700 65 T 850 40 L 1000 10 L 1000 200 L 0 200 Z" fill="url(#chart-grad)" />
               
               {/* Line */}
               <path d="M 0 170 Q 150 160 250 130 T 400 90 T 550 110 T 700 65 T 850 40 L 1000 10" fill="none" stroke="#0E9F6E" strokeWidth="4" />
            </svg>
            <div className="absolute right-4 top-4 bg-emerald-500/25 text-emerald-400 border border-emerald-500/20 py-1.5 px-3 rounded-lg font-mono text-xs flex items-center">
               <TrendingUp size={14} className="mr-1.5" /> Expectancy Limit Reached
            </div>
         </div>
      </div>

      {/* Grid of 100 Backtest Runs */}
      <div>
         <h3 className="text-2xl font-bold mb-8 flex items-center">
            <BarChart4 size={22} className="mr-3 text-primary" />
            Stress-Test Scenarios Catalog
         </h3>

         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentItems.map((test, idx) => (
              <div 
                key={test.id}
                className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
              >
                 <div>
                    <div className="flex justify-between items-center mb-4">
                       <span className="text-[10px] font-mono leading-normal bg-gray-50 text-gray-400 font-bold px-2 py-0.5 rounded uppercase">
                         RUN #{test.id}
                       </span>
                       <span className="text-xs font-mono font-bold text-primary">
                         {test.pair}
                       </span>
                    </div>
                    <h4 className="font-bold text-lg text-text-primary mb-2">
                      {test.strategy}
                    </h4>
                    <span className="text-xs text-text-secondary leading-relaxed block font-light">
                      Standardized simulation covering multiple economic events with high historical volume triggers.
                    </span>
                 </div>

                 <div className="border-t border-gray-50 pt-4 mt-6 grid grid-cols-2 gap-2 text-xs font-mono">
                    <div>
                       <span className="text-gray-400 block">Win Rate</span>
                       <span className="text-sm font-bold text-text-primary">{test.winRate}</span>
                    </div>
                    <div>
                       <span className="text-gray-400 block">Sample size</span>
                       <span className="text-sm font-bold text-text-primary">{test.totalTrades} trades</span>
                    </div>
                    <div className="col-span-2 border-t border-gray-50 pt-2 mt-2 flex justify-between items-center bg-primary-soft/50 p-2.5 rounded-lg border border-primary-soft/30">
                       <span className="text-gray-500">Outcome Yield</span>
                       <span className="text-emerald-600 font-bold">{test.result}</span>
                    </div>
                 </div>
              </div>
            ))}
         </div>

         {/* Pagination */}
         {totalPages > 1 && (
           <div className="flex justify-center items-center space-x-2 mt-12">
             <button
               onClick={() => {
                 setCurrentPage(p => Math.max(p - 1, 1));
                 window.scrollTo({ top: 900, behavior: 'smooth' });
               }}
               disabled={currentPage === 1}
               className="p-2 border border-gray-100 rounded-xl hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
             >
               <ChevronLeft size={20} />
             </button>
             
             {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum = currentPage;
                if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                if (pageNum < 1 || pageNum > totalPages) return null;
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => {
                      setCurrentPage(pageNum);
                      window.scrollTo({ top: 900, behavior: 'smooth' });
                    }}
                    className={`w-10 h-10 font-mono text-sm font-bold rounded-xl transition-all cursor-pointer ${
                      currentPage === pageNum 
                        ? 'bg-primary text-white shadow-md shadow-primary/25' 
                        : 'border border-gray-100 text-text-secondary hover:bg-gray-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
             })}

             <button
               onClick={() => {
                 setCurrentPage(p => Math.min(p + 1, totalPages));
                 window.scrollTo({ top: 900, behavior: 'smooth' });
               }}
               disabled={currentPage === totalPages}
               className="p-2 border border-gray-100 rounded-xl hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
             >
               <ChevronRight size={20} />
             </button>
           </div>
         )}
      </div>
    </motion.div>
  );
}
