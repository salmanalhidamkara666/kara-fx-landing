import { TRADES } from '../data';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';

export default function JournalPreview() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-4">Latest Execution</h2>
            <p className="text-text-secondary max-w-lg">
              Transparency is key. Browse my latest trades, entry logic, and performance metrics as they happen.
            </p>
          </div>
          <a href="/journal" className="mt-4 md:mt-0 text-primary font-bold flex items-center space-x-2 group">
            <span>View All Journals</span>
            <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {TRADES.map((trade, index) => (
            <motion.div
              key={trade.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-premium shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center text-white",
                    trade.type === 'Long' ? "bg-green-500" : "bg-red-500"
                  )}>
                    {trade.type === 'Long' ? <ArrowUpRight size={24} /> : <ArrowDownRight size={24} />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{trade.pair}</h3>
                    <p className="text-sm text-text-secondary">{trade.date} • {trade.session} Session</p>
                  </div>
                </div>
                <div className={cn(
                  "px-4 py-1.5 rounded-full text-sm font-bold",
                  trade.result === 'Win' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                )}>
                  {trade.result}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6 bg-gray-50 p-4 rounded-xl font-mono text-sm">
                <div>
                  <p className="text-gray-400 mb-1">Entry</p>
                  <p className="font-bold">{trade.entry}</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-1">Risk:Reward</p>
                  <p className="font-bold">{trade.rr}</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-1">SL / TP</p>
                  <p className="font-bold">{trade.sl} / {trade.tp}</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Analysis</p>
                <p className="text-text-secondary leading-relaxed line-clamp-2">
                  {trade.lesson}
                </p>
              </div>
              
              <div className="mt-6 flex items-center text-primary text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                <span>View Full Execution Details</span>
                <ArrowUpRight size={16} className="ml-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
