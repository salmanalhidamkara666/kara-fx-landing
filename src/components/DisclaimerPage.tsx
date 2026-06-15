import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

export default function DisclaimerPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pt-32 pb-24 max-w-3xl mx-auto px-4"
    >
      <div className="bg-rose-50 border border-rose-100 p-8 rounded-premium flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6 mb-12">
         <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <ShieldAlert size={26} />
         </div>
         <div>
            <h1 className="text-2xl font-bold text-rose-950 mb-2 font-display">Risk Disclaimer & Disclosure</h1>
            <p className="text-rose-900 text-sm font-light leading-relaxed">
              Trading high-leverage products such as gold (XAU/USD) involves substantial risk of capital loss. Past statistical records are never fully indicative of future outcomes.
            </p>
         </div>
      </div>

      <div className="prose max-w-none text-text-secondary text-sm font-light leading-relaxed space-y-6">
         <p>
           Forex and precious metal contract speculation under lower timeframes (specifically M5 models) involves extreme volatility and rapid exposure changes. Under certain macroeconomic events like US CPI, NFP, or FOMC rate announcements, market spreads can widen substantially and slippage can occur, impacting execution boundaries.
         </p>
         <p>
           All educational content, trade journals, volumes, backtest outcomes, and strategic material provided by KARA FX is generated for comparative simulation and general knowledge distribution purposes only. None of this material constitutes financial advisory, personal wealth coaching, or structured investment invitation.
         </p>
         <h4 className="text-lg font-bold text-text-primary font-display pt-4">Statistical Modeling Terms</h4>
         <p>
           By accessing the "The Probability Engine" manuals and simulation datasets, you acknowledge that you are fully responsible for your own risk rules. We enforce a maximum 0.5% risk rule explicitly inside the simulations to maintain high mathematical expectancy, but any execution outside of this parameter violates the systemic balance of the model.
         </p>
      </div>
    </motion.div>
  );
}
