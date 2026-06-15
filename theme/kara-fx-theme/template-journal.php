<?php
/**
 * Template Name: Trading Journal Template
 */
get_header(); ?>

<div class="max-w-7xl mx-auto px-4 py-20 bg-white">
    <div class="mb-16 text-center max-w-3xl mx-auto">
        <h1 class="text-5xl md:text-6xl font-bold mb-6 leading-tight">Trading Journal</h1>
        <p class="text-xl text-text-sec font-light">Every single execution logged with meticulous precision. Real data, real probability metrics.</p>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <?php
        $paged = (get_query_var('paged')) ? get_query_var('paged') : 1;
        $journals = new WP_Query(array(
            'post_type' => 'trading_journal',
            'posts_per_page' => 9,
            'paged' => $paged
        ));

        if ($journals->have_posts()) : while ($journals->have_posts()) : $journals->the_post();
            $res = strtolower(get_post_meta(get_the_ID(), 'trade_result', true));
            if (!$res) $res = 'PENDING';
            $cls = $res == 'win' ? 'bg-green-100 text-green-700' : ($res == 'loss' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700');
        ?>
        <div class="bg-white p-8 rounded-premium border border-gray-100 hover:shadow-2xl transition-all group duration-300 flex flex-col justify-between">
            <div>
                <div class="flex justify-between items-start mb-6">
                    <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest block"><?php the_date(); ?></span>
                    <span class="px-3 py-1 rounded-full text-xs font-black tracking-widest <?php echo $cls; ?>"><?php echo strtoupper($res); ?></span>
                </div>
                <h3 class="text-2xl font-bold group-hover:text-primary transition-colors leading-tight mb-4"><?php the_title(); ?></h3>
                <p class="text-text-sec text-sm leading-relaxed mb-6 line-clamp-3"><?php the_excerpt(); ?></p>
            </div>
            
            <div>
                <div class="grid grid-cols-2 gap-4 mb-6">
                    <div class="bg-gray-50 p-4 rounded-2xl text-center">
                        <span class="text-[10px] text-gray-400 uppercase block font-bold mb-1">Session</span>
                        <span class="font-bold text-sm text-text-main"><?php $s = get_post_meta(get_the_ID(), 'trade_session', true); echo $s ? $s : 'N/A'; ?></span>
                    </div>
                    <div class="bg-gray-50 p-4 rounded-2xl text-center">
                        <span class="text-[10px] text-gray-400 uppercase block font-bold mb-1">RR Ratio</span>
                        <span class="font-bold font-mono text-sm text-primary"><?php $rr = get_post_meta(get_the_ID(), 'trade_rr', true); echo $rr ? $rr : '1:2'; ?></span>
                    </div>
                </div>
                <a href="<?php the_permalink(); ?>" class="text-primary font-bold text-sm block text-center border-t border-gray-50 pt-4 hover:text-primary-dark transition-colors">Review Strategy Detail →</a>
            </div>
        </div>
        <?php endwhile; ?>
    </div>

    <!-- Pagination -->
    <div class="mt-16 flex justify-center">
        <?php 
        echo paginate_links(array(
            'base' => str_replace(999999999, '%#%', esc_url(get_pagenum_link(999999999))),
            'format' => '?paged=%#%',
            'current' => max(1, get_query_var('paged')),
            'total' => $journals->max_num_pages,
            'prev_text' => '← Prior',
            'next_text' => 'Next →',
            'type' => 'plain',
            'class' => 'inline-flex space-x-2'
        ));
        ?>
    </div>

    <?php wp_reset_postdata(); else: ?>
        <!-- Mockup fallbacks for fresh installs -->
        <?php 
        $mock_journals = [
            [
                'title' => 'XAU/USD Buy Scalp - Demand Zone Rebound',
                'result' => 'WIN',
                'session' => 'London',
                'rr' => '1:3.4',
                'desc' => 'Price swept the prior commercial Asia low into a strong Daily demand zone. Confirmed structure break on the M5 chart and executed full protocol.',
                'date' => 'Today'
            ],
            [
                'title' => 'XAU/USD Sell Scalp - Break of Structure',
                'result' => 'WIN',
                'session' => 'New York',
                'rr' => '1:2.8',
                'desc' => 'Execution based on NY open Liquidity Grab above London High. Smooth change of character (CHoCH) on the M5 frame allowed for quick entry and execution.',
                'date' => 'Yesterday'
            ],
            [
                'title' => 'XAU/USD Buy Plan - Order Block Mitigation',
                'result' => 'LOSS',
                'session' => 'London',
                'rr' => '1:3.0',
                'desc' => 'Attempted long positions on mitigation of the London open order block. The trade was stopped out due to sudden spikes on news events, managed risk tightly.',
                'date' => '3 Days Ago'
            ],
            [
                'title' => 'XAU/USD Sell Scalp - Daily Range Sweep',
                'result' => 'WIN',
                'session' => 'New York',
                'rr' => '1:4.0',
                'desc' => 'A flawless sweep of yesterday highs into NY open. Market structure shifted beautifully on M5 offering a neat risk-defined entry points.',
                'date' => '4 Days Ago'
            ],
            [
                'title' => 'XAU/USD Buy - Liquidity Grab Pivot',
                'result' => 'WIN',
                'session' => 'London',
                'rr' => '1:3.2',
                'desc' => 'A sweeps of Asia lows followed by institutional displacement up on high volume. Re-entry on the discount return block.',
                'date' => '5 Days Ago'
            ],
            [
                'title' => 'XAU/USD Sell - Asian Session Sweep',
                'result' => 'LOSS',
                'session' => 'Asia',
                'rr' => '1:2.0',
                'desc' => 'Took a low probability short near the Asia range boundaries. Caught in minor drawdown before final stop out, risk maintained cleanly.',
                'date' => '1 Week Ago'
            ]
        ];
        foreach($mock_journals as $mj): 
            $cls = $mj['result'] == 'WIN' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
        ?>
        <div class="bg-white p-8 rounded-premium border border-gray-100 hover:shadow-2xl transition-all group relative duration-300 flex flex-col justify-between">
            <div>
                <div class="flex justify-between items-start mb-6">
                    <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest block"><?php echo $mj['date']; ?></span>
                    <span class="px-4 py-1.5 rounded-full text-xs font-black tracking-widest <?php echo $cls; ?>"><?php echo $mj['result']; ?></span>
                </div>
                <h3 class="text-2xl font-bold group-hover:text-primary transition-colors leading-tight mb-4"><?php echo $mj['title']; ?></h3>
                <p class="text-text-sec text-sm leading-relaxed mb-6 line-clamp-3"><?php echo $mj['desc']; ?></p>
            </div>
            
            <div>
                <div class="grid grid-cols-2 gap-4 mb-6">
                    <div class="bg-gray-50 p-4 rounded-2xl text-center">
                        <span class="text-[10px] text-gray-400 uppercase block font-bold mb-1">Session</span>
                        <span class="font-bold text-sm text-text-main"><?php echo $mj['session']; ?></span>
                    </div>
                    <div class="bg-gray-50 p-4 rounded-2xl text-center">
                        <span class="text-[10px] text-gray-400 uppercase block font-bold mb-1">RR Ratio</span>
                        <span class="font-bold font-mono text-sm text-primary"><?php echo $mj['rr']; ?></span>
                    </div>
                </div>
                <a href="#" class="text-primary font-bold text-sm block text-center border-t border-gray-50 pt-4 hover:text-primary-dark transition-colors">Review Strategy Detail →</a>
            </div>
        </div>
        <?php endforeach; ?>
    </div>
    <?php endif; ?>
</div>

<?php get_footer(); ?>
