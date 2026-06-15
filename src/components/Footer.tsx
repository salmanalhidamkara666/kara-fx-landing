import { MessageCircle, Mail, MapPin, Send } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">K</div>
            <span className="font-display text-2xl font-bold tracking-tight">KARA FX</span>
          </div>
          <p className="text-gray-400 leading-relaxed mb-8">
            Professional Forex Education Focused on Probability, Risk Management & Discipline. Mastering XAU/USD M5 Scalping with institutional clarity.
          </p>
          <div className="flex space-x-4">
            <a href="https://wa.me/085536601150" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
              <MessageCircle size={20} />
            </a>
            <a href="mailto:salmanalhidamkara666@gmail.com" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6 pt-2">Quick Links</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
            <li><a href="/about" className="hover:text-primary transition-colors">About Kara FX</a></li>
            <li><a href="/blog" className="hover:text-primary transition-colors">Trading Blog</a></li>
            <li><a href="/journal" className="hover:text-primary transition-colors">Trading Journal</a></li>
            <li><a href="/disclaimer" className="hover:text-primary transition-colors">Risk Disclaimer</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6 pt-2">Trading CPTs</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="/backtest" className="hover:text-primary transition-colors">Backtest Showcase</a></li>
            <li><a href="/ebook" className="hover:text-primary transition-colors">eBook Store</a></li>
            <li><a href="/journal?result=Win" className="hover:text-primary transition-colors">Winning Setups</a></li>
            <li><a href="/blog?category=Strategy" className="hover:text-primary transition-colors">XAU/USD M5 Scalp</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6 pt-2">Newsletter</h4>
          <p className="text-sm text-gray-400 mb-6">Join 2,000+ traders receiving weekly probability reports and trade analysis.</p>
          <form className="relative">
            <input 
              type="email" 
              placeholder="Your email" 
              className="w-full bg-gray-800 border-none rounded-premium px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none"
            />
            <button className="absolute right-2 top-2 p-1.5 bg-primary rounded-lg hover:bg-primary-dark transition-colors">
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 space-y-4 md:space-y-0">
        <p>© {currentYear} KARA FX. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
      
      {/* Risk Disclaimer Bottom */}
      <div className="max-w-7xl mx-auto px-4 mt-8">
        <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50">
          <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-bold">Trading Risk Disclosure</p>
          <p className="text-xs text-gray-400 leading-relaxed">
            Trading foreign exchange on margin carries a high level of risk, and may not be suitable for all investors. The high degree of leverage can work against you as well as for you. Before deciding to invest in foreign exchange you should carefully consider your investment objectives, level of experience, and risk appetite. The possibility exists that you could sustain a loss of some or all of your initial investment and therefore you should not invest money that you cannot afford to lose.
          </p>
        </div>
      </div>
    </footer>
  );
}
