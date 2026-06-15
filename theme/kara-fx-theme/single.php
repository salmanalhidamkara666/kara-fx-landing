<?php get_header(); ?>

<?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
    <article class="max-w-4xl mx-auto px-4 py-20">
        <header class="mb-12">
            <div class="flex items-center space-x-2 text-[#0E9F6E] font-bold text-sm mb-4 uppercase tracking-widest">
                 <span><?php the_category(', '); ?></span>
            </div>
            <h1 class="text-4xl md:text-6xl font-bold mb-6 leading-tight"><?php the_title(); ?></h1>
            <div class="flex items-center space-x-6 text-gray-400 text-sm font-medium">
                <span class="flex items-center uppercase tracking-wider">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    <?php echo get_the_date(); ?>
                </span>
                <span class="uppercase tracking-wider">By Kara FX</span>
            </div>
        </header>

        <?php if ( has_post_thumbnail() ) : ?>
            <div class="rounded-[24px] overflow-hidden mb-12 shadow-2xl">
                <?php the_post_thumbnail('full', array('class' => 'w-full h-auto')); ?>
            </div>
        <?php endif; ?>

        <div class="prose prose-xl max-w-none text-gray-800 leading-relaxed font-serif">
            <?php the_content(); ?>
        </div>

        <!-- Educational Sidebar / Footer CTA in Article -->
        <section class="mt-20 pt-10 border-t">
            <div class="bg-[#111827] text-white p-10 rounded-[32px] relative overflow-hidden">
                <div class="relative z-10">
                    <h3 class="text-3xl font-bold mb-4">Master This Strategy?</h3>
                    <p class="text-gray-400 mb-8 max-w-lg">Deep dive into XAU/USD M5 Scalping with my institutional eBook "The Probability Engine".</p>
                    <a href="https://wa.me/085536601150" class="bg-[#0E9F6E] text-white px-8 py-4 rounded-[18px] font-bold inline-block hover:bg-[#0B5D46] transition-all">
                        Order Paper via WhatsApp
                    </a>
                </div>
                <div class="absolute right-0 bottom-0 top-0 w-1/4 bg-white/5 -skew-x-12 translate-x-1/2"></div>
            </div>
        </section>

        <div class="mt-12 flex items-center justify-between">
            <div class="flex space-x-4">
                <?php previous_post_link('%link', '← Previous Article', true); ?>
                <?php next_post_link('%link', 'Next Article →', true); ?>
            </div>
        </div>
    </article>
<?php endwhile; endif; ?>

<?php get_footer(); ?>
