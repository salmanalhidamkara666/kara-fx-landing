<?php
/**
 * Template Name: Contact Page Template
 */
get_header(); ?>

<section class="pt-32 pb-20 bg-white">
    <div class="max-w-7xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-20">
            <div>
                <h1 class="text-6xl font-bold mb-8">Let's Discuss <br/><span class="text-primary">Probability.</span></h1>
                <p class="text-gray-500 text-xl leading-relaxed mb-12">
                    Whether you have questions about XAU/USD market structure or our educational eBook, I am here to provide professional institutional clarity.
                </p>
                
                <div class="space-y-8">
                    <a href="https://wa.me/085536601150" class="flex items-center space-x-4 group">
                        <div class="w-16 h-16 bg-primary-soft text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                             <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.55 4.12 1.516 5.862l-1.611 5.888 6.012-1.577C7.587 23.363 9.722 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm.011 18.04c-1.879 0-3.645-.506-5.166-1.402l-.37-.22-3.83.948 1.03-3.664-.242-.384c-1.026-1.631-1.569-3.528-1.569-5.466 0-5.426 4.414-9.84 9.841-9.84 5.426 0 9.84 4.414 9.84 9.841-.001 5.432-4.415 9.847-9.845 9.847z"/></svg>
                        </div>
                        <div>
                            <p class="text-sm font-bold text-gray-400 uppercase">Direct Connect</p>
                            <p class="text-xl font-bold">085536601150</p>
                        </div>
                    </a>
                    
                    <div class="flex items-center space-x-4">
                        <div class="w-16 h-16 bg-gray-50 text-gray-400 rounded-2xl flex items-center justify-center">
                             <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                        </div>
                        <div>
                            <p class="text-sm font-bold text-gray-400 uppercase">Email Support</p>
                            <p class="text-xl font-bold">salmanalhidamkara666@gmail.com</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="bg-gray-50 p-12 rounded-[32px] border">
                <h3 class="text-2xl font-bold mb-8">Send Intelligence Request</h3>
                <form class="space-y-6">
                    <div class="grid grid-cols-2 gap-4">
                        <div class="space-y-2">
                             <label class="text-xs font-bold uppercase text-gray-400">Full Name</label>
                             <input type="text" placeholder="Kara FX" class="w-full p-4 rounded-premium border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-primary outline-none">
                        </div>
                        <div class="space-y-2">
                             <label class="text-xs font-bold uppercase text-gray-400">Email Address</label>
                             <input type="email" placeholder="kara@fx.com" class="w-full p-4 rounded-premium border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-primary outline-none">
                        </div>
                    </div>
                    <div class="space-y-2">
                         <label class="text-xs font-bold uppercase text-gray-400">Topic of Interest</label>
                         <select class="w-full p-4 rounded-premium border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-primary outline-none bg-white">
                             <option>XAU/USD Scalping Strategy</option>
                             <option>Risk Management Coaching</option>
                             <option>eBook Purchase Support</option>
                             <option>Joint Venture / Institutional</option>
                         </select>
                    </div>
                    <div class="space-y-2">
                         <label class="text-xs font-bold uppercase text-gray-400">Message</label>
                         <textarea rows="4" placeholder="How can I help you master your edges?" class="w-full p-4 rounded-premium border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-primary outline-none"></textarea>
                    </div>
                    <button class="w-full bg-primary text-white py-5 rounded-premium font-bold hover:bg-primary-dark transition-all">Submit Request</button>
                </form>
            </div>
        </div>
    </div>
</section>

<?php get_footer(); ?>
