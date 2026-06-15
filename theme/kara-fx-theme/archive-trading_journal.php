<?php get_header(); ?>

<div class="max-w-7xl mx-auto px-4 py-20">
    <div class="mb-12 text-center">
        <h1 class="text-5xl font-bold mb-4">Trading Intelligence Journal</h1>
        <p class="text-gray-600 max-w-2xl mx-auto">Every trade is a lesson in probability. Explore my latest executions on XAU/USD M5.</p>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
            <article class="bg-white rounded-[18px] border shadow-sm p-8 hover:shadow-lg transition-all group">
                <div class="flex justify-between items-start mb-6">
                    <div>
                        <h2 class="text-2xl font-bold"><?php the_title(); ?></h2>
                        <span class="text-xs text-gray-400 font-mono"><?php the_date(); ?></span>
                    </div>
                    <?php 
                    $result = get_post_meta( get_the_ID(), 'trade_result', true );
                    $result_class = ( strtolower($result) == 'win' ) ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
                    ?>
                    <span class="px-3 py-1 rounded-full text-xs font-bold <?php echo $result_class; ?>">
                        <?php echo $result ? $result : 'Executed'; ?>
                    </span>
                </div>

                <div class="bg-gray-50 rounded-xl p-4 grid grid-cols-2 gap-4 mb-6 font-mono text-xs">
                    <div>
                        <span class="text-gray-400 block mb-1">Session</span>
                        <span class="font-bold"><?php echo get_post_meta( get_the_ID(), 'trade_session', true ); ?></span>
                    </div>
                    <div>
                        <span class="text-gray-400 block mb-1">RR Ratio</span>
                        <span class="font-bold"><?php echo get_post_meta( get_the_ID(), 'trade_rr', true ); ?></span>
                    </div>
                </div>

                <div class="text-sm text-gray-600 mb-6 line-clamp-3">
                    <?php the_excerpt(); ?>
                </div>

                <a href="<?php the_permalink(); ?>" class="text-[#0E9F6E] font-bold text-sm flex items-center group">
                    View Execution Logic <span class="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </a>
            </article>
        <?php endwhile; endif; ?>
    </div>
</div>

<?php get_footer(); ?>
