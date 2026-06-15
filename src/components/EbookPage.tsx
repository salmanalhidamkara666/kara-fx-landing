import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Star, HelpCircle, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { EBOOKS } from '../data';

export default function EbookPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // Compact grid to prevent visual exhaustion

  const totalPages = Math.ceil(EBOOKS.length / itemsPerPage);
  const currentItems = EBOOKS.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const features = [
    '12 Core Strategy Subsets (PDF Format)',
    'Interactive Excel Backtest Tracker Metric Tool',
    '30 Days VIP Discord Community Access',
    'Free Lifetime Volume Updates (Up to Vol 100)',
    'Clean Interactive Order Imbalance Checklists'
  ];

  const handleWhatsappOrder = (volume?: string) => {
    const textMsg = volume 
      ? `Halo Kara FX, saya ingin memesan eBook The Probability Engine khususnya Volume ${volume}.`
      : `Halo Kara FX, saya ingin memesan paket lengkap Premium eBook The Probability Engine.`;
    window.open(`https://wa.me/085536601150?text=${encodeURIComponent(textMsg)}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pt-32 pb-24"
    >
      {/* Hero Squeeze */}
      <section className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center mb-28">
        <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-primary-soft text-primary px-4 py-2 rounded-full text-sm font-semibold">
                <span className="w-2 h-2 bg-primary rounded-full animate-ping"></span>
                <span>The Definitive Guide for XAU/USD M5 Scalpers</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">Master the <span className="text-primary">Probability Engine.</span></h1>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed font-light">
                Ditch the retail indicators and lagging lines. Learn raw, clinical, institutional order block flow executions based entirely on systematic liquidity rules.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => handleWhatsappOrder()}
                  className="bg-primary text-white px-10 py-5 rounded-premium font-bold hover:bg-primary-dark transition-all shadow-2xl shadow-primary/30 text-center flex items-center justify-center space-x-3 cursor-pointer"
                >
                    <span>Pesan via WhatsApp</span>
                </button>
                <div className="flex flex-col justify-center text-center sm:text-left">
                  <span className="text-lg font-black text-text-primary font-mono">Rp 250.000</span>
                  <span className="text-xs text-gray-400 font-mono font-bold uppercase tracking-wider">Satu Kali Bayar (Lifetime)</span>
                </div>
            </div>
        </div>
        
        {/* Mockup Ebook Illustration */}
        <div className="relative flex justify-center items-center">
            {/* Ambient blur */}
            <div className="absolute inset-0 bg-primary/5 rounded-[48px] filter blur-2xl" />
            
            <div className="w-72 h-[420px] bg-[#0E9F6E] rounded-3xl shadow-2xl origin-center rotate-6 border-[10px] border-text-primary p-8 text-white relative overflow-hidden flex flex-col justify-between">
                <div className="absolute inset-x-0 top-0 h-40 bg-white/5 skew-y-12 origin-top-left" />
                <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-emerald-500 rounded-full blur-3xl opacity-60" />
                
                <div className="relative z-10 flex justify-between">
                    <span className="text-[10px] uppercase font-mono font-bold tracking-widest bg-white/10 px-3 py-1 rounded-full">Pro Edition</span>
                    <span className="text-[10px] uppercase font-mono font-bold tracking-widest bg-yellow-400 text-black px-3 py-1 rounded-full">M5 GOLD</span>
                </div>
                
                <div className="relative z-10 py-8">
                     <span className="text-6xl font-sans font-black tracking-tighter block leading-none text-white opacity-20">XAU</span>
                     <h2 className="text-2xl font-black tracking-wider leading-tight font-sans mt-2">THE PROBABILITY ENGINE</h2>
                     <p className="text-[9px] text-primary-soft/80 font-mono tracking-widest mt-4 border-b border-white/20 pb-4 uppercase">INSTITUTIONAL M5 PROTOCOLS</p>
                </div>
                
                <div className="relative z-10 flex justify-between items-center text-[9px] font-mono opacity-80 pt-4">
                     <span>BY KARA FX</span>
                     <span>VOL 1.0 - 100.0</span>
                </div>
            </div>
            
            <div className="absolute -bottom-10 right-4 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-[185px]">
                 <span className="text-[10px] text-gray-400 uppercase font-black tracking-wider block mb-1 font-mono">Series syllabus</span>
                 <span className="text-xl font-bold text-text-primary">100 Comprehensive Volumes</span>
            </div>
        </div>
      </section>

      {/* Structured Chapters Directory */}
      <section className="bg-gray-50 border-y border-gray-100 py-24 mb-24">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
               <h3 className="text-3xl font-bold mb-4">Explore the Volumes Database</h3>
               <p className="text-text-secondary text-sm font-light">
                 Our system updates with new educational micro-volumes dynamically. Browse all 100 chapters currently hosted in our core syllabus archive.
               </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
               {currentItems.map((book) => (
                  <div key={book.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
                     <div>
                        <div className="flex justify-between items-center mb-4">
                           <span className="text-[10px] font-mono uppercase bg-primary-soft text-primary font-bold px-2.5 py-1 rounded-full">
                             {book.category}
                           </span>
                           <span className="text-xs font-mono text-gray-400 uppercase font-bold">
                             Volume {book.id}
                           </span>
                        </div>
                        <h4 className="font-bold text-lg text-text-primary mb-2 line-clamp-1">{book.title}</h4>
                        <p className="text-text-secondary text-xs leading-relaxed font-light mb-6 line-clamp-3">{book.description}</p>
                     </div>
                     
                     <button
                       onClick={() => handleWhatsappOrder(book.id)}
                       className="bg-gray-50 hover:bg-primary hover:text-white border border-gray-150 py-2.5 rounded-xl font-bold text-xs text-text-primary transition-all flex items-center justify-center space-x-2 w-full cursor-pointer"
                     >
                       <BookOpen size={14} />
                       <span>Order This Volume</span>
                     </button>
                  </div>
               ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2 mt-12">
                <button
                  onClick={() => {
                    setCurrentPage(p => Math.max(p - 1, 1));
                    window.scrollTo({ top: 550, behavior: 'smooth' });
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
                         window.scrollTo({ top: 550, behavior: 'smooth' });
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
                    window.scrollTo({ top: 550, behavior: 'smooth' });
                  }}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-gray-100 rounded-xl hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
         </div>
      </section>

      {/* Complete Packaging Outcomes */}
      <section className="max-w-4xl mx-auto px-4 text-center">
         <h3 className="text-3xl font-bold mb-4">Pack-In Deliverables</h3>
         <p className="text-text-secondary text-sm font-light mb-12">Our manual package provides you with immediate actionable value, discarding ongoing costly subscriptions.</p>
         
         <div className="bg-white rounded-premium border border-gray-100 p-8 md:p-12 text-left shadow-lg">
            <div className="grid md:grid-cols-2 gap-8">
               <div className="space-y-4">
                  {features.map((feat, idx) => (
                     <div key={idx} className="flex items-start space-x-3 text-sm text-text-primary">
                        <div className="w-5 h-5 bg-primary-soft text-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                           <Check size={12} />
                        </div>
                        <span className="font-light">{feat}</span>
                     </div>
                  ))}
               </div>
               
               <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex flex-col justify-between">
                  <div>
                     <span className="text-xs font-bold text-gray-400 font-mono tracking-widest uppercase">Pricing Scheme</span>
                     <h4 className="text-3xl font-black text-text-primary font-mono mt-2 mb-1">Rp 250.000</h4>
                     <p className="text-xs text-text-secondary leading-relaxed font-light">One-time payment unlocks complete 100 chapters archive forever with no recurring billing.</p>
                  </div>
                  
                  <button 
                    onClick={() => handleWhatsappOrder()}
                    className="bg-primary text-white py-3 rounded-xl font-bold text-sm w-full hover:bg-primary-dark transition-all mt-4 cursor-pointer"
                  >
                     Secure Lifetime Access
                  </button>
               </div>
            </div>
         </div>
      </section>
    </motion.div>
  );
}
