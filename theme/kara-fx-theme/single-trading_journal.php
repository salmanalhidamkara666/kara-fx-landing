<?php get_header(); ?>

<?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
    <article class="max-w-4xl mx-auto px-4 py-20">
        <header class="mb-12">
            <div class="flex items-center space-x-2 text-[#0E9F6E] font-bold text-sm mb-4">
                 <span>Trading Journal</span>
                 <span>/</span>
                 <span>XAU/USD M5</span>
            </div>
            <h1 class="text-5xl font-bold mb-6"><?php the_title(); ?></h1>
            <div class="flex items-center space-x-6 text-gray-400 text-sm font-medium">
                <span>Date: <?php echo get_the_date(); ?></span>
                <span>Session: <?php echo get_post_meta(get_the_ID(), 'trade_session', true); ?></span>
            </div>
        </header>

        <?php if ( has_post_thumbnail() ) : ?>
            <div class="rounded-[24px] overflow-hidden mb-12 shadow-2xl">
                <?php the_post_thumbnail('full', array('class' => 'w-full h-auto')); ?>
            </div>
        <?php endif; ?>

        <div class="grid md:grid-cols-3 gap-8 mb-12">
             <div class="bg-gray-50 p-6 rounded-2xl border">
                 <span class="text-xs font-bold text-gray-400 uppercase block mb-1">Entry Price</span>
                 <span class="text-xl font-mono font-bold"><?php echo get_post_meta(get_the_ID(), 'entry_price', true); ?></span>
             </div>
             <div class="bg-gray-50 p-6 rounded-2xl border">
                 <span class="text-xs font-bold text-gray-400 uppercase block mb-1">Stop Loss</span>
                 <span class="text-xl font-mono font-bold"><?php echo get_post_meta(get_the_ID(), 'stop_loss', true); ?></span>
             </div>
             <div class="bg-gray-50 p-6 rounded-2xl border">
                 <span class="text-xs font-bold text-gray-400 uppercase block mb-1">Take Profit</span>
                 <span class="text-xl font-mono font-bold"><?php echo get_post_meta(get_the_ID(), 'take_profit', true); ?></span>
             </div>
        </div>

        <div class="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            <?php the_content(); ?>
        </div>

        <section class="mt-20 pt-10 border-t">
            <h3 class="text-2xl font-bold mb-6">Psyhology & Lesson Learned</h3>
            <div class="bg-[#EAF8F2] p-8 rounded-[24px] border border-[#0E9F6E]/10">
                <p class="text-gray-800 italic"><?php echo get_post_meta(get_the_ID(), 'psychology_notes', true); ?></p>
            </div>
        </section>

        <div class="mt-20 flex justify-center">
            <a href="https://wa.me/085536601150?text=I'm%20interested%20in%20learning%20the%20strategy%20behind%20the%2Trade%20at%20<?php the_permalink(); ?>" class="bg-[#0E9F6E] text-white px-10 py-5 rounded-[18px] font-bold shadow-lg hover:bg-[#0B5D46] transition-all">
                Discuss Strategy via WhatsApp
            </a>
        </div>
    </article>
<?php endwhile; endif; ?>

<?php get_footer(); ?>
