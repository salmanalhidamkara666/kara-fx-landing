<?php
/**
 * Template Name: About Page Template
 */
get_header(); ?>

<section class="pt-32 pb-20 bg-white">
    <div class="max-w-7xl mx-auto px-4">
        <div class="max-w-3xl">
            <h1 class="text-6xl font-bold mb-8 leading-tight">Mastering Markets Through <span class="text-primary">Discipline.</span></h1>
            <p class="text-2xl text-gray-500 leading-relaxed font-light mb-20 italic border-l-4 border-primary pl-8">
                "Trading is not a game of certainties. It is a game of probability. My goal is to teach you how to build a high-expectancy engine."
            </p>
        </div>
        
        <div class="grid md:grid-cols-2 gap-16 items-center">
            <div class="rounded-[40px] overflow-hidden aspect-[4/5] shadow-2xl">
                <img src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=1200" alt="Kara FX Philosophy" class="w-full h-full object-cover">
            </div>
            
            <div class="space-y-12">
                <div>
                    <h2 class="text-3xl font-bold mb-6">The Story of Kara FX</h2>
                    <p class="text-gray-600 leading-relaxed mb-6 text-lg">
                        I didn't start as a professional. Like many, I struggled with emotions and the "get rich quick" mentality. It was only after embracing the math of probability and the institutional logic of the XAU/USD M5 timeframe that I found my consistent edge.
                    </p>
                    <p class="text-gray-600 leading-relaxed text-lg">
                        Today, I lead a community of disciplined traders focused on structured execution and rigorous risk management. We don't chase pips; we follow the protocol.
                    </p>
                </div>
                
                <div class="grid grid-cols-2 gap-8">
                    <div class="bg-gray-50 p-8 rounded-premium">
                        <span class="text-4xl font-bold text-primary block mb-2">1:2+</span>
                        <p class="text-sm font-bold text-gray-400 uppercase tracking-widest">Target RR Ratio</p>
                    </div>
                    <div class="bg-gray-50 p-8 rounded-premium">
                        <span class="text-4xl font-bold text-primary block mb-2">M5</span>
                        <p class="text-sm font-bold text-gray-400 uppercase tracking-widest">Execution Frame</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<?php get_footer(); ?>
