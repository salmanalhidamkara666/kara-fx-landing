<?php
/**
 * Template Name: Backtest Page Template
 */
get_header(); ?>

<div class="max-w-7xl mx-auto px-4 py-20 bg-white">
    <div class="mb-16 text-center max-w-3xl mx-auto">
        <h1 class="text-5xl md:text-6xl font-bold mb-6 leading-tight">Backtest Analytics</h1>
        <p class="text-xl text-text-sec font-light">Data-driven confirmation of our mathematical edge. Review historical sample trades on XAU/USD.</p>
    </div>

    <!-- 1. BACKTEST KPIS METRICS -->
    <div class="grid grid-cols-2 md:grid-cols-5 gap-6 mb-16">
        <div class="bg-gray-50 p-6 rounded-3xl border border-gray-100 text-center">
            <span class="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-2">Total Sample</span>
            <span class="text-3xl font-black text-text-main font-mono">150 Trades</span>
        </div>
        <div class="bg-gray-50 p-6 rounded-3xl border border-gray-100 text-center">
            <span class="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-2">Win Rate</span>
            <span class="text-3xl font-black text-primary font-mono">74.6%</span>
        </div>
        <div class="bg-gray-50 p-6 rounded-3xl border border-gray-100 text-center">
            <span class="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-2">Profit Factor</span>
            <span class="text-3xl font-black text-primary font-mono">3.12</span>
        </div>
        <div class="bg-gray-50 p-6 rounded-3xl border border-gray-100 text-center">
            <span class="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-2">Avg. RR</span>
            <span class="text-3xl font-black text-text-main font-mono">1:2.8</span>
        </div>
        <div class="bg-primary/5 p-6 rounded-3xl border border-primary/10 text-center col-span-2 md:col-span-1">
            <span class="text-[10px] text-primary/80 font-bold uppercase tracking-widest block mb-2">Net Expectancy</span>
            <span class="text-3xl font-black text-primary font-mono">+186%</span>
        </div>
    </div>

    <!-- 2. GRID OF SCENARIOS -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <?php
        $backtests = new WP_Query(array(
            'post_type' => 'backtest',
            'posts_per_page' => 12
        ));

        if ($backtests->have_posts()) : while ($backtests->have_posts()) : $backtests->the_post();
            $res = strtolower(get_post_meta(get_the_ID(), 'backtest_result', true));
            if (!$res) $res = 'WIN';
            $cls = $res == 'win' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
        ?>
        <div class="bg-white p-8 rounded-premium border border-gray-100 hover:shadow-2xl transition-all group flex flex-col justify-between duration-300">
            <div>
                <div class="flex justify-between items-center mb-6">
                    <span class="text-[10px] font-mono text-gray-400 uppercase font-bold"><?php the_date(); ?></span>
                    <span class="px-3 py-1 rounded-full text-xs font-black tracking-widest <?php echo $cls; ?>"><?php echo strtoupper($res); ?></span>
                </div>
                <h3 class="text-2xl font-bold group-hover:text-primary transition-colors leading-tight mb-4"><?php the_title(); ?></h3>
                <p class="text-text-sec text-sm leading-relaxed mb-6 line-clamp-3"><?php the_excerpt(); ?></p>
            </div>
            
            <div>
                <div class="bg-gray-50 rounded-2xl p-4 grid grid-cols-2 gap-4 mb-6 text-center font-mono text-xs">
                    <div><span class="text-gray-400 block pb-1">Win Size</span><span class="font-bold text-sm text-text-main"><?php $ws = get_post_meta(get_the_ID(), 'backtest_win_size', true); echo $ws ? $ws : '+3.0R'; ?></span></div>
                    <div><span class="text-gray-400 block pb-1">Avg. Slip</span><span class="font-bold text-sm text-primary">0.1 pips</span></div>
                </div>
                <a href="<?php the_permalink(); ?>" class="text-primary font-bold text-sm block text-center border-t border-gray-50 pt-4 hover:text-primary-dark transition-colors">Study Execution Logic →</a>
            </div>
        </div>
        <?php endwhile; wp_reset_postdata(); else: ?>
            <!-- Fallbacks for empty setups -->
            <?php 
            $mock_backtests = [
                [
                    'title' => 'Liquidity Sweep Above NYC open Highs',
                    'tag' => 'NYC Open Sweep',
                    'class' => 'WIN',
                    'outcome' => '+3.5R',
                    'desc' => 'Analysis of the session high liquidity pool on Gold. Clear distribution shift on the M5 timeframe with a clean return to the mitigation block.',
                    'ratio' => '1:3.5'
                ],
                [
                    'title' => 'M5 Order Block Rebound after Asia Low Sweep',
                    'tag' => 'Asian Session Pivot',
                    'class' => 'WIN',
                    'outcome' => '+2.8R',
                    'desc' => 'Detailed tracking of Asian consolidation boundaries sweep during pre-London session. Quick structured reversal off the discount order block.',
                    'ratio' => '1:2.8'
                ],
                [
                    'title' => 'Demand Mitigation during London Open',
                    'tag' => 'Institutional Demand',
                    'class' => 'LOSS',
                    'outcome' => '-1.0R',
                    'desc' => 'Long position attempted on M5 demand block. Clear stop run triggered before the actual move proceeded. Risk strictly limited to planned amount.',
                    'ratio' => '1:3.0'
                ],
                [
                    'title' => 'Change of Character (CHoCH) at Premium Supply',
                    'tag' => 'Structure Shift',
                    'class' => 'WIN',
                    'outcome' => '+4.0R',
                    'desc' => 'Gold swept extreme daily structure highs leading to an aggressive change of character on the M5 grid. Retrace entry offered highly precise risk limits.',
                    'ratio' => '1:4.0'
                ],
                [
                    'title' => 'XAU/USD M5 Support Break Squeeze',
                    'tag' => 'Volatility Breakout',
                    'class' => 'WIN',
                    'outcome' => '+3.0R',
                    'desc' => 'High momentum breakout of short consolidating ranges below major psychological limits, with exact stop management.',
                    'ratio' => '1:3.0'
                ],
                [
                    'title' => 'Consolidation Range Boundary Rejection',
                    'tag' => 'Range Bound Strategy',
                    'class' => 'LOSS',
                    'outcome' => '-1.0R',
                    'desc' => 'Attempted range continuation from the low limits. Stopped out when news liquidity surged down to sweep key retail demand blocks.',
                    'ratio' => '1:2.0'
                ]
            ];
            foreach($mock_backtests as $i => $mb): 
                $cls = $mb['class'] == 'WIN' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
            ?>
            <div class="bg-white p-8 rounded-premium border border-gray-100 hover:shadow-2xl transition-all group flex flex-col justify-between duration-300">
                <div>
                    <!-- Abstract visual design for the backtest chart vector sketch -->
                    <div class="aspect-video rounded-2xl overflow-hidden mb-6 bg-gradient-to-br from-[#0B0F19] to-[#122336] p-4 flex flex-col justify-between text-white relative">
                        <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
                        <div class="flex justify-between items-center z-10 font-mono text-[9px] font-bold">
                            <span class="bg-white/10 px-2 py-0.5 rounded text-gray-300"><?php echo $mb['tag']; ?></span>
                            <span class="text-primary"><?php echo $mb['outcome']; ?></span>
                        </div>
                        
                        <!-- Mini SVG chart drawing -->
                        <div class="w-full h-12 relative z-10 my-2">
                            <svg viewBox="0 0 100 50" class="w-full h-full" fill="none">
                                <path d="M 0 45 L 30 35 L 45 40 L 60 15 L 75 25 L 95 5" stroke="<?php echo $mb['class'] == 'WIN' ? '#0E9F6E' : '#EF4444'; ?>" stroke-width="1.5" />
                                <?php if($mb['class'] == 'WIN'): ?>
                                    <circle cx="95" cy="5" r="2" fill="#0E9F6E" />
                                    <line x1="60" y1="15" x2="60" y2="45" stroke="#0E9F6E" stroke-dasharray="1,1" stroke-width="0.5" />
                                    <text x="63" y="42" fill="#0E9F6E" font-size="5">Protocol Trigger</text>
                                <?php else: ?>
                                    <circle cx="45" cy="40" r="2" fill="#EF4444" />
                                    <line x1="45" y1="40" x2="45" y2="48" stroke="#EF4444" stroke-dasharray="1,1" stroke-width="0.5" />
                                    <text x="49" y="46" fill="#EF4444" font-size="5">Stop Run</text>
                                <?php endif; ?>
                            </svg>
                        </div>
                    </div>

                    <div class="flex justify-between items-center mb-6">
                        <span class="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-wider">Historical Runs</span>
                        <span class="px-3 py-1.5 rounded-full text-xs font-black tracking-widest <?php echo $cls; ?>"><?php echo $mb['class']; ?></span>
                    </div>
                    <h3 class="text-2xl font-bold group-hover:text-primary transition-colors leading-tight mb-4"><?php echo $mb['title']; ?></h3>
                    <p class="text-text-sec text-sm leading-relaxed mb-6 line-clamp-3"><?php echo $mb['desc']; ?></p>
                </div>
                
                <div>
                    <div class="bg-gray-50 rounded-2xl p-4 grid grid-cols-2 gap-4 mb-6 text-center font-mono text-xs">
                        <div><span class="text-gray-400 block pb-1">Expected Max</span><span class="font-bold text-sm text-text-main"><?php echo $mb['outcome']; ?></span></div>
                        <div><span class="text-gray-400 block pb-1">Plan Ratio</span><span class="font-bold text-sm text-primary"><?php echo $mb['ratio']; ?></span></div>
                    </div>
                    <a href="#" class="text-primary font-bold text-sm block text-center border-t border-gray-50 pt-4 hover:text-primary-dark transition-colors">Study Execution Logic →</a>
                </div>
            </div>
            <?php endforeach; ?>
        <?php endif; ?>
    </div>
</div>

<?php get_footer(); ?>
