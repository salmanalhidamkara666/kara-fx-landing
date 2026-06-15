<?php get_header(); ?>

<div class="pt-32 pb-20 bg-gray-50 min-h-screen">
    <div class="max-w-7xl mx-auto px-4">
        <header class="text-center mb-20">
            <h1 class="text-5xl md:text-7xl font-bold mb-6">Market <span class="text-primary">Intelligence</span></h1>
            <p class="text-xl text-gray-500 max-w-2xl mx-auto">Exploring the structural mechanics and probabilities of the XAU/USD market.</p>
        </header>
        
        <div class="grid md:grid-cols-3 gap-8 lg:gap-12">
            <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
                <article class="bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <?php if ( has_post_thumbnail() ) : ?>
                        <div class="aspect-video bg-gray-100 overflow-hidden">
                            <?php the_post_thumbnail( 'large', array( 'class' => 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' ) ); ?>
                        </div>
                    <?php else: ?>
                        <div class="aspect-video bg-primary-soft flex items-center justify-center text-primary/20">
                             <svg width="48" height="48" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75 3.54-1.96-2.36L6.5 17h11l-3.54-4.71z"></path></svg>
                        </div>
                    <?php endif; ?>
                    
                    <div class="p-8">
                        <div class="flex items-center space-x-2 text-xs font-bold text-primary uppercase tracking-widest mb-4">
                             <span><?php echo get_the_category()[0]->name; ?></span>
                             <span>•</span>
                             <span class="text-gray-400 font-mono"><?php echo get_the_date(); ?></span>
                        </div>
                        <h2 class="text-2xl font-bold mb-4 leading-tight group-hover:text-primary transition-colors">
                            <a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
                        </h2>
                        <p class="text-gray-500 text-sm mb-8 leading-relaxed line-clamp-3">
                            <?php echo wp_trim_words( get_the_excerpt(), 25 ); ?>
                        </p>
                        <a href="<?php the_permalink(); ?>" class="text-sm font-bold flex items-center group/btn text-primary">
                            Read Analysis 
                            <span class="ml-2 group-hover/btn:translate-x-1 transition-transform">→</span>
                        </a>
                    </div>
                </article>
            <?php endwhile; wp_reset_postdata(); else: ?>
                <div class="col-span-full py-20 text-center">
                    <p class="text-gray-400 font-medium">No intelligence found in this session. Please import the content XML.</p>
                </div>
            <?php endif; ?>
        </div>
        
        <div class="mt-16 flex justify-center">
            <?php the_posts_pagination( array(
                'mid_size'  => 2,
                'prev_text' => '<span class="text-primary font-bold">← Previous</span>',
                'next_text' => '<span class="text-primary font-bold">Next →</span>',
            ) ); ?>
        </div>
    </div>
</div>

<?php get_footer(); ?>
