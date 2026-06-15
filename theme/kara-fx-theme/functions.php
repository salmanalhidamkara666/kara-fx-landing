<?php
/**
 * KARA FX Theme Functions
 */

if ( ! defined( 'ABSPATH' ) ) exit;

function kara_fx_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption' ) );
    
    register_nav_menus( array(
        'primary' => __( 'Primary Menu', 'kara-fx' ),
        'footer'  => __( 'Footer Menu', 'kara-fx' ),
    ) );
}
add_action( 'after_setup_theme', 'kara_fx_setup' );

function kara_fx_scripts() {
    wp_enqueue_style( 'kara-fx-google-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@600;700&family=Montserrat:wght@700&display=swap', false );
    wp_enqueue_style( 'kara-fx-style', get_stylesheet_uri() );
    wp_enqueue_script( 'kara-fx-main', get_template_directory_uri() . '/js/main.js', array(), '1.0', true );
}
add_action( 'wp_enqueue_scripts', 'kara_fx_scripts' );

/**
 * Register Custom Post Types
 */
function kara_fx_register_cpts() {
    
    // Trading Journal
    register_post_type( 'trading_journal', array(
        'labels' => array(
            'name' => __( 'Trading Journals', 'kara-fx' ),
            'singular_name' => __( 'Journal Entry', 'kara-fx' ),
        ),
        'public' => true,
        'has_archive' => true,
        'menu_icon' => 'dashicons-chart-bar',
        'supports' => array( 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ),
        'show_in_rest' => true,
    ) );

    // Backtests
    register_post_type( 'backtest', array(
        'labels' => array(
            'name' => __( 'Backtests', 'kara-fx' ),
            'singular_name' => __( 'Backtest', 'kara-fx' ),
        ),
        'public' => true,
        'has_archive' => true,
        'menu_icon' => 'dashicons-analytics',
        'supports' => array( 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ),
        'show_in_rest' => true,
    ) );

    // eBooks
    register_post_type( 'ebook', array(
        'labels' => array(
            'name' => __( 'eBooks', 'kara-fx' ),
            'singular_name' => __( 'eBook', 'kara-fx' ),
        ),
        'public' => true,
        'has_archive' => true,
        'menu_icon' => 'dashicons-book-alt',
        'supports' => array( 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ),
        'show_in_rest' => true,
    ) );
}
add_action( 'init', 'kara_fx_register_cpts' );
