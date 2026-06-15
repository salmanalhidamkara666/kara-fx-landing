import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, BarChart3 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-white">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-soft/30 -skew-x-12 translate-x-1/4 -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 bg-primary-soft text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span>Mastering Probability, Risk & Discipline</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Professional Forex Education Focused on <span className="text-primary">Structured Execution.</span>
          </h1>
          
          <p className="text-xl text-text-secondary mb-10 max-w-xl leading-relaxed">
            I specialize in XAU/USD scalping on the M5 timeframe, applying institutional principles of liquidity and probability to master the markets.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-primary flex items-center justify-center space-x-2">
              <span>Explore Trading Journal</span>
              <BarChart3 size={20} />
            </button>
            <button className="bg-white border-2 border-gray-100 hover:border-primary text-text-primary px-6 py-3 rounded-premium font-medium transition-all flex items-center justify-center space-x-2 group">
              <span>Get My eBook</span>
              <BookOpen size={20} className="group-hover:text-primary transition-colors" />
            </button>
          </div>
          
          <div className="mt-12 flex items-center space-x-8">
            <div className="flex flex-col">
              <span className="text-2xl font-bold font-mono">RR 1:2+</span>
              <span className="text-xs text-text-secondary uppercase tracking-widest font-semibold">Min. Risk Reward</span>
            </div>
            <div className="h-10 w-px bg-gray-200" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold font-mono">M5</span>
              <span className="text-xs text-text-secondary uppercase tracking-widest font-semibold">Core Timeframe</span>
            </div>
            <div className="h-10 w-px bg-gray-200" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold font-mono">XAU</span>
              <span className="text-xs text-text-secondary uppercase tracking-widest font-semibold">Gold Specialist</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative rounded-[32px] overflow-hidden shadow-2xl shadow-primary/20 aspect-4/5 md:aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1611974717482-411a7629633e?auto=format&fit=crop&q=80&w=1200" 
              alt="Trading Desk" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-8">
              <div className="glass p-6 rounded-2xl text-white">
                <p className="italic text-lg mb-2">"Trading is not about being right. It's about being consistent with a high-expectancy process."</p>
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold">K</div>
                  <span className="font-semibold">— Kara FX</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating Card */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-primary/10 max-w-[200px]"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-gray-400 uppercase">Live Journal</span>
              <span className="w-2 h-2 bg-green-500 rounded-full" />
            </div>
            <div className="space-y-1">
              <p className="font-mono font-bold text-primary">+2.5% Gain</p>
              <p className="text-xs text-gray-500">XAU/USD M5 Scalp</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
