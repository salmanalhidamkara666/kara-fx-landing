<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              primary: '#0E9F6E',
              'primary-dark': '#0B5D46',
              'primary-soft': '#EAF8F2',
              'text-main': '#111827',
              'text-sec': '#6B7280',
            },
            borderRadius: {
              'premium': '18px',
            }
          }
        }
      }
    </script>
    <style type="text/css">
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@600;700&display=swap');
        
        body { font-family: 'Inter', sans-serif; -webkit-font-smoothing: antialiased; }
        h1, h2, h3, h4 { font-family: 'Poppins', sans-serif; }
        
        /* Fallback for Tailwind if CDN lags */
        .premium-shadow { shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); }
        .glass { background: rgba(255, 255, 255, 0.8); backdrop-filter: blur(8px); }
    </style>
</head>
<body <?php body_class('bg-white text-text-main'); ?>>
<header class="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b">
    <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <a href="<?php echo home_url(); ?>" class="flex items-center space-x-2 group">
            <div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl uppercase transition-transform group-hover:rotate-6">K</div>
            <span class="text-2xl font-bold tracking-tight">KARA FX</span>
        </a>
        
        <nav class="hidden md:flex items-center space-x-8 text-sm font-semibold">
            <?php
            if (has_nav_menu('primary')) {
                wp_nav_menu( array(
                    'theme_location' => 'primary',
                    'container' => false,
                    'items_wrap' => '%3$s',
                    'fallback_cb' => false,
                ) );
            } else {
                echo '<a href="/" class="hover:text-primary transition-colors">Home</a>';
                echo '<a href="/blog" class="hover:text-primary transition-colors">Blog</a>';
                echo '<a href="/journal" class="hover:text-primary transition-colors">Journal</a>';
                echo '<a href="/contact" class="hover:text-primary transition-colors text-white bg-primary px-4 py-2 rounded-lg">Contact</a>';
            }
            ?>
        </nav>

        <div class="md:hidden">
             <button class="p-2 text-primary">
                 <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16m-7 6h7"></path></svg>
             </button>
        </div>
    </div>
</header>
<main class="pt-24 min-h-screen">
