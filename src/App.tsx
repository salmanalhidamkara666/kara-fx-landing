import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import JournalPreview from './components/JournalPreview';
import BlogPreview from './components/BlogPreview';
import Footer from './components/Footer';

// Page Components
import AboutPage from './components/AboutPage';
import BlogPage from './components/BlogPage';
import JournalPage from './components/JournalPage';
import BacktestPage from './components/BacktestPage';
import EbookPage from './components/EbookPage';
import ContactPage from './components/ContactPage';
import DisclaimerPage from './components/DisclaimerPage';

const Home = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <Hero />
    
    {/* Philosophy Section */}
    <section className="py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <div className="w-12 h-12 bg-primary-soft text-primary rounded-2xl flex items-center justify-center font-bold text-xl">01</div>
          <h3 className="text-2xl font-bold">Probability Over Prediction</h3>
          <p className="text-text-secondary leading-relaxed">
            Professional trading isn't about knowing where the market will go. It's about recognizing high-probability setups and executing them flawlessly.
          </p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 bg-primary-soft text-primary rounded-2xl flex items-center justify-center font-bold text-xl">02</div>
          <h3 className="text-2xl font-bold">Strict Risk Management</h3>
          <p className="text-text-secondary leading-relaxed">
            We prioritize capital preservation. Every trade is calculated with a precise RR 1:2 or 1:3 ratio, ensuring longevity in the market.
          </p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 bg-primary-soft text-primary rounded-2xl flex items-center justify-center font-bold text-xl">03</div>
          <h3 className="text-2xl font-bold">Institutional Discipline</h3>
          <p className="text-text-secondary leading-relaxed">
            Scalping requires extreme focus and discipline. We follow a structured plan based on liquidity sweeps and market structure.
          </p>
        </div>
      </div>
    </section>

    <JournalPreview />
    
    {/* eBook Featured */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-primary rounded-[32px] p-12 md:p-20 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Your Institutional Journey Today.</h2>
            <p className="text-primary-soft/80 text-lg mb-10 leading-relaxed">
              My comprehensive eBook "The Probability Engine" covers everything from M5 liquidity to the psychology of a professional scalper.
            </p>
            <button 
              onClick={() => window.open('https://wa.me/085536601150?text=Halo%2520Kara%2520FX%252C%2520saya%2520tertarik%2520untuk%2520memesan%2520eBook%2520The%2520Probability%2520Engine%2520dari%2520Landing%2520Beranda.', '_blank')}
              className="bg-white text-primary px-8 py-4 rounded-premium font-bold hover:bg-gray-100 transition-colors shadow-lg shadow-black/10 cursor-pointer"
            >
              Get the eBook via WhatsApp
            </button>
          </div>
          <div className="mt-12 md:mt-0 relative z-10">
             <div className="w-64 h-80 bg-white/10 backdrop-blur rounded-2xl border border-white/20 rotate-6 flex items-center justify-center text-8xl font-black opacity-20">BOOK</div>
          </div>
          {/* Accent circles */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-black/10 rounded-full blur-3xl" />
        </div>
      </div>
    </section>

    <BlogPreview />
    
    {/* FAQ Section */}
    <section className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-12">Frequent Questions</h2>
        <div className="space-y-4 text-left">
          {[
            { q: "Why XAU/USD M5 Scalping?", a: "Gold offers high liquidity and volatility, while the M5 timeframe provides clear structural zones for high-RR setups." },
            { q: "What is your typical risk per trade?", a: "I strictly risk 0.5% to 1% per trade to manage drawdown and maintain emotional equilibrium." },
            { q: "Can a beginner follow your methodology?", a: "Yes, but we focus on teaching the 'Why' before the 'How'. Understanding probability takes time." }
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100">
              <h4 className="font-bold text-lg mb-2">{item.q}</h4>
              <p className="text-text-secondary">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </motion.div>
);

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white selection:bg-primary/20 selection:text-primary">
        <Navbar />
        
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/journal" element={<JournalPage />} />
              <Route path="/backtest" element={<BacktestPage />} />
              <Route path="/ebook" element={<EbookPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />
            </Routes>
          </AnimatePresence>
        </main>



    <Footer />

        {/* Floating WhatsApp */}
        <a 
          href="https://wa.me/085536601150?text=Hallo%20Kara%20FX%2C%20saya%20tertarik%20dengan%20layanan%20dan%20eBook%20trading%20Anda."
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl shadow-green-500/40 hover:scale-110 transition-transform flex items-center group cursor-pointer"
        >
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:mr-2 transition-all duration-500 whitespace-nowrap font-bold">Chat with Kara FX</span>
          <MessageCircle fill="currentColor" />
        </a>
      </div>
    </Router>
  );
}
