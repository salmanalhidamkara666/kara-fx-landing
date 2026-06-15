import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, TrendingUp, Award, Clock, ArrowRight, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { TRADES } from '../data';
import { Trade } from '../types';

export default function JournalPage() {
  const [sessionFilter, setSessionFilter] = useState('All');
  const [resultFilter, setResultFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null);

  const tradesPerPage = 12;

  // Filter Trades
  const filteredTrades = TRADES.filter(trade => {
    const matchesSession = sessionFilter === 'All' || trade.session === sessionFilter;
    const matchesResult = resultFilter === 'All' || 
                          (resultFilter === 'Wins' && trade.result === 'Win') ||
                          (resultFilter === 'Losses' && trade.result === 'Loss');
    return matchesSession && matchesResult;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredTrades.length / tradesPerPage);
  const indexOfLastTrade = currentPage * tradesPerPage;
  const indexOfFirstTrade = indexOfLastTrade - tradesPerPage;
  const currentTrades = filteredTrades.slice(indexOfFirstTrade, indexOfLastTrade);

  // Stats calculation
  const totalWins = TRADES.filter(t => t.result === 'Win').length;
  const winRate = ((totalWins / TRADES.length) * 100).toFixed(1);

  const handlePageChange = (pageNum: number) => {
    setCurrentPage(pageNum);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pt-32 pb-24 max-w-7xl mx-auto px-4"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-primary text-xs uppercase font-mono font-bold tracking-widest bg-primary-soft px-4 py-2 rounded-full mb-4 inline-block">
          TRANSPARENT METRICS
        </span>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Execution Ledger</h1>
        <p className="text-text-secondary leading-relaxed font-light">
          We back every piece of advice with dry transaction logs. Review our latest 100 consecutive M5 scalps on XAU/USD meticulously compiled across active sessions.
        </p>
      </div>

      {/* Real-time Simulated Analytics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <div className="bg-white border border-gray-100 p-6 rounded-[24px] shadow-sm flex flex-col justify-between">
           <span className="text-xs font-mono uppercase text-gray-400 font-bold tracking-wider">Total Ledger Trades</span>
           <span className="text-4xl font-black text-text-primary font-mono mt-3 mb-1">{TRADES.length}</span>
           <span className="text-xs text-primary font-semibold flex items-center">
             <TrendingUp size={12} className="mr-1" />
             Verified sample length
           </span>
        </div>
        
        <div className="bg-white border border-gray-100 p-6 rounded-[24px] shadow-sm flex flex-col justify-between">
           <span className="text-xs font-mono uppercase text-gray-400 font-bold tracking-wider">Sample Win Rate</span>
           <span className="text-4xl font-black text-primary font-mono mt-3 mb-1">{winRate}%</span>
           <span className="text-xs text-primary font-semibold flex items-center">
             <Award size={12} className="mr-1" />
             Mathematical Expectancy
           </span>
        </div>

        <div className="bg-white border border-gray-100 p-6 rounded-[24px] shadow-sm flex flex-col justify-between">
           <span className="text-xs font-mono uppercase text-gray-400 font-bold tracking-wider">Minimum Target RR</span>
           <span className="text-4xl font-black text-text-primary font-mono mt-3 mb-1">1:3.0</span>
           <span className="text-xs text-gray-400 font-semibold uppercase font-mono">
             Fixed protocol ratio
           </span>
        </div>

        <div className="bg-white border border-gray-100 p-6 rounded-[24px] shadow-sm flex flex-col justify-between">
           <span className="text-xs font-mono uppercase text-gray-400 font-bold tracking-wider">Cumulative Return</span>
           <span className="text-4xl font-black text-emerald-600 font-mono mt-3 mb-1">+142.4R</span>
           <span className="text-xs text-primary font-semibold flex items-center">
             <TrendingUp size={12} className="mr-1" />
             Compounded expectancy
           </span>
        </div>
      </div>

      {/* Logs and Filters Bar */}
      <div className="bg-white rounded-[32px] border border-gray-100 shadow-xl overflow-hidden">
         {/* Filter Section */}
         <div className="p-6 bg-gray-50/70 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h3 className="font-bold text-lg text-text-primary flex items-center">
              <BookOpen size={18} className="mr-2 text-primary" />
              Trade List Execution Ledger
            </h3>
            
            <div className="flex flex-wrap gap-3 w-full sm:w-auto justify-end">
               {/* Result Filter */}
               <select 
                 value={resultFilter} 
                 onChange={(e) => { setResultFilter(e.target.value); setCurrentPage(1); }}
                 className="bg-white border border-gray-200 text-sm py-2 px-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 text-text-primary"
               >
                 <option value="All">All Results</option>
                 <option value="Wins">Wins Only</option>
                 <option value="Losses">Losses Only</option>
               </select>

               {/* Session Filter */}
               <select 
                 value={sessionFilter} 
                 onChange={(e) => { setSessionFilter(e.target.value); setCurrentPage(1); }}
                 className="bg-white border border-gray-200 text-sm py-2 px-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 text-text-primary"
               >
                 <option value="All">All Sessions</option>
                 <option value="London">London Open</option>
                 <option value="New York">New York</option>
                 <option value="Asia">Asia</option>
               </select>
            </div>
         </div>

         {/* Log Table for Desktop / Cards for Mobile */}
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="bg-gray-50 border-b border-gray-100 text-xs font-mono text-gray-400 font-bold uppercase">
                   <th className="py-4 px-6">ID</th>
                   <th className="py-4 px-6">Instrument</th>
                   <th className="py-4 px-6">Direction</th>
                   <th className="py-4 px-6">Entry Price</th>
                   <th className="py-4 px-6">SL / TP Boundary</th>
                   <th className="py-4 px-6">Target RR</th>
                   <th className="py-4 px-6">Session</th>
                   <th className="py-4 px-6 text-center">Result</th>
                   <th className="py-4 px-6 text-right">Details</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                 {currentTrades.map((trade) => (
                   <tr key={trade.id} className="hover:bg-gray-50/50 transition-colors text-sm text-text-primary">
                     <td className="py-4 px-6 font-mono text-xs text-gray-400">#{trade.id}</td>
                     <td className="py-4 px-6 font-bold">{trade.pair}</td>
                     <td className="py-4 px-6">
                       <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-mono font-bold leading-normal uppercase ${
                         trade.type === 'Long' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                       }`}>
                         {trade.type}
                       </span>
                     </td>
                     <td className="py-4 px-6 font-mono text-xs">${trade.entry}</td>
                     <td className="py-4 px-6 font-mono text-xs">
                        <span className="text-rose-500">{trade.sl}</span> / <span className="text-emerald-500">{trade.tp}</span>
                     </td>
                     <td className="py-4 px-6 font-mono text-xs font-bold text-gray-500">{trade.rr}</td>
                     <td className="py-4 px-6 font-mono text-xs">{trade.session}</td>
                     <td className="py-4 px-6 text-center">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold leading-normal font-mono ${
                          trade.result === 'Win' ? 'bg-primary-soft text-primary' : 'bg-rose-100 text-rose-700'
                        }`}>
                          {trade.result}
                        </span>
                     </td>
                     <td className="py-4 px-6 text-right">
                        <button 
                          onClick={() => setSelectedTrade(trade)}
                          className="text-primary hover:text-primary-dark font-semibold text-xs transition-colors flex items-center justify-end space-x-1 ml-auto cursor-pointer"
                        >
                          <span>Review</span>
                          <ArrowRight size={14} />
                        </button>
                     </td>
                   </tr>
                 ))}
               </tbody>
            </table>
         </div>

         {/* If database is empty based on filters */}
         {currentTrades.length === 0 && (
            <div className="p-16 text-center text-gray-400">
               Tidak ada logs yang cocok dengan kriteria filter. Silakan reset opsi filter Anda.
            </div>
         )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-12">
          <button
            onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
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
                 onClick={() => handlePageChange(pageNum)}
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
            onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-2 border border-gray-100 rounded-xl hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      {/* Review Trade Details Modal */}
      <AnimatePresence>
        {selectedTrade && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTrade(null)}
              className="absolute inset-0 bg-black"
            />
            
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative bg-white rounded-[32px] p-8 md:p-12 max-w-xl w-full z-10 border border-gray-100 shadow-2xl"
            >
              <button 
                onClick={() => setSelectedTrade(null)}
                className="absolute right-6 top-6 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-text-primary transition-colors cursor-pointer"
              >
                <ChevronLeft size={24} />
              </button>

              <h2 className="text-2xl font-bold mb-6 text-text-primary flex items-center">
                <span className="w-3 h-3 bg-primary rounded-full mr-3 animate-ping" />
                Scalp Execution Analysis #{selectedTrade.id}
              </h2>

              <div className="grid grid-cols-2 gap-4 mb-6 bg-gray-50 p-6 rounded-2xl border border-gray-100 font-mono text-xs text-text-primary">
                 <div>
                    <span className="text-gray-400 block mb-1">Pair / Instrument</span>
                    <span className="text-sm font-bold">{selectedTrade.pair}</span>
                 </div>
                 <div>
                    <span className="text-gray-400 block mb-1">Order Direction</span>
                    <span className={`text-sm font-bold uppercase ${
                      selectedTrade.type === 'Long' ? 'text-emerald-600' : 'text-rose-600'
                    }`}>{selectedTrade.type}</span>
                 </div>
                 <div className="border-t border-gray-150 pt-3">
                    <span className="text-gray-400 block mb-1">Target Risk/Reward</span>
                    <span className="text-sm font-bold text-gray-700">{selectedTrade.rr}</span>
                 </div>
                 <div className="border-t border-gray-150 pt-3">
                    <span className="text-gray-400 block mb-1">Session Open</span>
                    <span className="text-sm font-bold text-gray-700">{selectedTrade.session}</span>
                 </div>
              </div>

              <div className="mb-8">
                 <h4 className="font-bold text-sm tracking-wide uppercase font-mono text-gray-400 mb-3">Confluence Lesson & Notes</h4>
                 <p className="text-text-secondary text-sm font-light leading-relaxed bg-primary-soft/50 p-6 rounded-2xl border border-primary-soft">
                   {selectedTrade.lesson}
                 </p>
              </div>

              <div className="flex justify-between items-center text-xs text-gray-400 font-mono">
                 <span>Recorded on: {selectedTrade.date}</span>
                 <span className={`font-bold uppercase ${
                   selectedTrade.result === 'Win' ? 'text-primary' : 'text-rose-500'
                 }`}>
                   TRADE OUTCOME: {selectedTrade.result}
                 </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
