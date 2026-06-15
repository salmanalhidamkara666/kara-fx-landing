<?php get_header(); ?>

<div class="max-w-4xl mx-auto px-4 py-20">
    <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
        <h1 class="text-5xl font-bold mb-10"><?php the_title(); ?></h1>
        <div class="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            <?php the_content(); ?>
        </div>
    <?php endwhile; endif; ?>
</div>

<?php get_footer(); ?>
