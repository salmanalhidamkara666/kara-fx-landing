<?php get_header(); ?>

<div class="max-w-7xl mx-auto px-4 py-20">
    <header class="mb-12 border-b pb-8">
        <h1 class="text-5xl font-bold mb-4">
            <?php 
                if ( is_category() ) : single_cat_title();
                elseif ( is_tag() ) : single_tag_title();
                elseif ( is_author() ) : echo 'Articles by ' . get_the_author();
                else : echo 'Intelligence Archives';
                endif;
            ?>
        </h1>
        <p class="text-gray-500">Exploring the structural mechanics of the financial markets.</p>
    </header>
    
    <div class="grid md:grid-cols-3 gap-8">
        <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
            <article class="bg-white rounded-[18px] border shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
                <div class="p-8">
                    <h2 class="text-2xl font-bold mb-4 group-hover:text-[#0E9F6E] transition-colors">
                        <a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
                    </h2>
                    <p class="text-gray-600 text-sm mb-6"><?php echo wp_trim_words( get_the_excerpt(), 20 ); ?></p>
                    <a href="<?php the_permalink(); ?>" class="text-sm font-bold flex items-center group">
                        Read Analysis <span class="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                </div>
            </article>
        <?php endwhile; endif; ?>
    </div>
    
    <div class="mt-12 flex justify-center">
        <?php the_posts_pagination( array(
            'mid_size'  => 2,
            'prev_text' => __( 'Back', 'textdomain' ),
            'next_text' => __( 'Forward', 'textdomain' ),
        ) ); ?>
    </div>
</div>

<?php get_footer(); ?>
