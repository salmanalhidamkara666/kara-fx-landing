import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !msg) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setMsg('');
    }, 4000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pt-32 pb-24 max-w-7xl mx-auto px-4"
    >
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-primary text-xs uppercase font-mono font-bold tracking-widest bg-primary-soft px-4 py-2 rounded-full mb-4 inline-block">
          SECURE CONNECTION
        </span>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Speculators Desk</h1>
        <p className="text-text-secondary leading-relaxed font-light">
          Have queries about the M5 systematic strategy, institutional setups or custom licensing? Drop us a prompt or connect with us directly.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto items-start">
         {/* Detail blocks */}
         <div className="lg:col-span-2 space-y-6">
            <h3 className="text-2xl font-bold text-text-primary mb-6">Direct Channels</h3>
            
            <a 
              href="https://wa.me/085536601150?text=Halo%2520Kara%2520FX" 
              target="_blank" 
              rel="noreferrer" 
              className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex items-center space-x-4 cursor-pointer"
            >
               <div className="w-12 h-12 bg-green-50 text-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={24} />
               </div>
               <div>
                  <span className="text-[10px] font-mono uppercase text-gray-400 font-bold block">WhatsApp Hot Desk</span>
                  <span className="text-base font-bold text-text-primary group-hover:text-primary transition-colors">+62 855-3660-1150</span>
               </div>
            </a>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-4">
               <div className="w-12 h-12 bg-primary-soft text-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail size={24} />
               </div>
               <div>
                  <span className="text-[10px] font-mono uppercase text-gray-400 font-bold block">Secure Email</span>
                  <span className="text-base font-bold text-text-primary">salmanalhidamkara666@gmail.com</span>
               </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-4">
               <div className="w-12 h-12 bg-gray-100 text-gray-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} />
               </div>
               <div>
                  <span className="text-[10px] font-mono uppercase text-gray-400 font-bold block">Execution Hub</span>
                  <span className="text-base font-bold text-text-primary">Jakarta, Indonesia</span>
               </div>
            </div>
         </div>

         {/* Form card */}
         <div className="lg:col-span-3 bg-white border border-gray-100 shadow-xl rounded-[32px] p-8 md:p-10 relative">
            <h3 className="text-2xl font-bold text-text-primary mb-6">Drop a Note</h3>
            
            {submitted ? (
               <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="bg-primary-soft text-primary p-8 rounded-2xl border border-primary-soft text-center space-y-3"
               >
                  <CheckCircle2 size={48} className="mx-auto" />
                  <h4 className="font-bold text-lg">Pesan Terkirim</h4>
                  <p className="text-sm font-light text-text-secondary">Pesan desk Anda telah diterima di log data Kara FX. Kami akan mengontak Anda kembali secepatnya!</p>
               </motion.div>
            ) : (
               <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                     <label className="text-xs font-mono uppercase text-gray-400 font-bold block mb-2">Nama Lengkap</label>
                     <input 
                       type="text" 
                       value={name}
                       onChange={(e) => setName(e.target.value)}
                       required
                       placeholder="Misal: Bapak Trader"
                       className="w-full bg-gray-50/50 border border-gray-200 py-3 px-4 rounded-xl text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                     />
                  </div>

                  <div>
                     <label className="text-xs font-mono uppercase text-gray-400 font-bold block mb-2">Alamat Email</label>
                     <input 
                       type="email" 
                       value={email}
                       onChange={(e) => setEmail(e.target.value)}
                       required
                       placeholder="misal: trader@forex.com"
                       className="w-full bg-gray-50/50 border border-gray-200 py-3 px-4 rounded-xl text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                     />
                  </div>

                  <div>
                     <label className="text-xs font-mono uppercase text-gray-400 font-bold block mb-2">Pesan / Konsultasi</label>
                     <textarea 
                       value={msg}
                       onChange={(e) => setMsg(e.target.value)}
                       required
                       rows={4}
                       placeholder="Bagikan deskripsi tantangan trading Anda atau pertanyaan..."
                       className="w-full bg-gray-50/50 border border-gray-200 py-3 px-4 rounded-xl text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                     />
                  </div>

                  <button 
                    type="submit"
                    className="bg-primary text-white font-bold w-full py-4 rounded-xl hover:bg-primary-dark transition-all flex items-center justify-center space-x-2 shadow-lg shadow-primary/20 cursor-pointer"
                  >
                     <Send size={16} />
                     <span>Kirim via Desk</span>
                  </button>
               </form>
            )}
         </div>
      </div>
    </motion.div>
  );
}
