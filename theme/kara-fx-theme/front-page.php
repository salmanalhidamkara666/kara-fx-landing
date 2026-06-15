<?php get_header(); ?>

<!-- 1. HERO SECTION -->
<section class="relative pt-32 pb-20 overflow-hidden bg-white">
    <div class="absolute top-0 right-0 w-1/2 h-full bg-primary-soft/30 -skew-x-12 translate-x-1/4 -z-10"></div>
    <div class="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
            <div class="inline-flex items-center space-x-2 bg-primary-soft text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <span class="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                <span>Mastering Probability, Risk & Discipline</span>
            </div>
            <h1 class="text-5xl md:text-7xl font-bold leading-tight mb-6">
                Professional Forex Education Focused on <span class="text-primary">Structured Execution.</span>
            </h1>
            <p class="text-xl text-text-sec mb-10 max-w-xl leading-relaxed font-light">
                I specialize in XAU/USD scalping on the M5 timeframe, applying institutional principles of liquidity and probability to master the markets.
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
                <a href="/journal" class="bg-primary text-white px-8 py-4 rounded-premium font-bold hover:bg-primary-dark transition-all text-center shadow-lg shadow-primary/20">
                    Explore Trading Journal
                </a>
                <a href="/ebook" class="bg-white border-2 border-gray-100 text-text-main px-8 py-4 rounded-premium font-bold hover:border-primary transition-all text-center">
                    Get My eBook
                </a>
            </div>
            <div class="mt-12 flex items-center space-x-8 opacity-60">
                <div class="flex flex-col"><span class="text-2xl font-bold font-mono">RR 1:3</span><span class="text-[10px] uppercase font-bold text-gray-400">Target</span></div>
                <div class="h-8 w-px bg-gray-200"></div>
                <div class="flex flex-col"><span class="text-2xl font-bold font-mono">XAU</span><span class="text-[10px] uppercase font-bold text-gray-400">Focus</span></div>
                <div class="h-8 w-px bg-gray-200"></div>
                <div class="flex flex-col"><span class="text-2xl font-bold font-mono">M5</span><span class="text-[10px] uppercase font-bold text-gray-400">Scalp</span></div>
            </div>
        </div>
        <div class="relative">
            <!-- Glowing Modern SVG Trading Dashboard Illustration - 100% stable offline fallback -->
            <div class="rounded-[40px] overflow-hidden shadow-2xl aspect-[4/5] bg-[#0B0F19] border-8 border-white p-6 flex flex-col justify-between text-white font-sans relative">
                <!-- Grid background overlay -->
                <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
                
                <!-- Dashboard Header -->
                <div class="relative z-10 flex justify-between items-center bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                    <div class="flex items-center space-x-3">
                        <div class="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                        <span class="font-mono text-xs text-gray-300 font-bold tracking-widest">XAUUSD.M5</span>
                    </div>
                    <div class="flex items-center space-x-2">
                        <span class="bg-primary/20 text-primary text-[10px] uppercase font-bold tracking-wide px-2 py-1 rounded">PROBABILITY: 87%</span>
                    </div>
                </div>

                <!-- Glowing Chart SVG -->
                <div class="relative z-10 flex-grow my-6 flex items-center justify-center">
                    <svg viewBox="0 0 320 240" class="w-full h-full text-primary animate-pulse" fill="none">
                        <!-- Chart Lines and Gradients -->
                        <defs>
                            <linearGradient id="chart-glow-fp" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stop-color="#0E9F6E" stop-opacity="0.4"/>
                                <stop offset="100%" stop-color="#0E9F6E" stop-opacity="0"/>
                            </linearGradient>
                        </defs>
                        <!-- Grid Lines -->
                        <path d="M0 40 H320 M0 100 H320 M0 160 H320" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
                        <!-- Fibonacci level markers -->
                        <line x1="0" y1="80" x2="320" y2="80" stroke="rgba(14,159,110,0.15)" stroke-dasharray="4,4" />
                        <text x="5" y="75" fill="#0E9F6E" font-size="8" font-family="monospace" opacity="0.6">FIB 0.618 (OB ZONE)</text>
                        
                        <!-- Candlestick lines -->
                        <!-- Bar 1 (Green) -->
                        <line x1="30" y1="180" x2="30" y2="140" stroke="#0E9F6E" stroke-width="1.5" />
                        <rect x="25" y="150" width="10" height="25" fill="#0E9F6E" rx="1" />
                        <!-- Bar 2 (Red) -->
                        <line x1="70" y1="165" x2="70" y2="135" stroke="#EF4444" stroke-width="1.5" />
                        <rect x="65" y="140" width="10" height="15" fill="#EF4444" rx="1" />
                        <!-- Bar 3 (Green) -->
                        <line x1="110" y1="150" x2="110" y2="100" stroke="#0E9F6E" stroke-width="1.5" />
                        <rect x="105" y="110" width="10" height="30" fill="#0E9F6E" rx="1" />
                        <!-- Bar 4 (Green) -->
                        <line x1="150" y1="110" x2="150" y2="70" stroke="#0E9F6E" stroke-width="1.5" />
                        <rect x="145" y="80" width="10" height="25" fill="#0E9F6E" rx="1" />
                        <!-- Liquidity sweep annotation -->
                        <path d="M 152 70 L 157 60 L 162 70" stroke="#0E9F6E" stroke-width="1.5" fill="none" />
                        <circle cx="157" cy="60" r="3" fill="#0E9F6E" />
                        <text x="170" y="63" fill="#0E9F6E" font-size="8" font-family="monospace" font-weight="bold">LIQUIDITY SWEEP</text>
                        
                        <!-- Bar 5 (Red) -->
                        <line x1="190" y1="105" x2="190" y2="75" stroke="#EF4444" stroke-width="1.5" />
                        <rect x="185" y="82" width="10" height="18" fill="#EF4444" rx="1" />
                        <!-- Bar 6 (Green) -->
                        <line x1="230" y1="95" x2="230" y2="50" stroke="#0E9F6E" stroke-width="1.5" />
                        <rect x="225" y="60" width="10" height="30" fill="#0E9F6E" rx="1" />
                        <!-- Bar 7 (Green) -->
                        <line x1="270" y1="65" x2="270" y2="30" stroke="#0E9F6E" stroke-width="1.5" />
                        <rect x="265" y="40" width="10" height="20" fill="#0E9F6E" rx="1" />

                        <!-- Area Glow under candlesticks -->
                        <path d="M25 175 L105 140 L145 105 L225 90 L265 60 L265 240 L25 240 Z" fill="url(#chart-glow-fp)" />
                    </svg>
                </div>

                <!-- Dashboard Footer -->
                <div class="relative z-10 grid grid-cols-3 gap-2 bg-white/5 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-center font-mono text-[10px]">
                    <div>
                        <span class="text-gray-400 block uppercase">Balance</span>
                        <span class="text-emerald-400 font-bold">$104,250.70</span>
                    </div>
                    <div class="border-x border-white/10">
                        <span class="text-gray-400 block uppercase">Win Rate</span>
                        <span class="text-white font-bold">78.4%</span>
                    </div>
                    <div>
                        <span class="text-gray-400 block uppercase">Risk Limit</span>
                        <span class="text-red-400 font-bold">0.5% max</span>
                    </div>
                </div>
            </div>
            <!-- Bottom Left Floating Panel -->
            <div class="absolute -bottom-6 -left-6 bg-white p-5 rounded-[22px] shadow-2xl border border-primary/10 max-w-[220px] z-20">
                <p class="text-[10px] font-bold text-gray-400 uppercase mb-1">Live Result</p>
                <div class="text-lg font-bold text-primary font-mono tracking-tight flex items-center">
                    <span class="w-2.5 h-2.5 bg-primary rounded-full mr-2 animate-ping"></span>
                    +12.5% Month
                </div>
            </div>
        </div>
    </div>
</section>

<!-- 2. PHILOSOPHY SECTION -->
<section class="py-24 bg-white border-y border-gray-50">
    <div class="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-12">
        <?php 
        $philosophy = [
            ['01', 'Probability Over Prediction', 'Trading isn\'t about knowing where the market will go. It\'s about recognizing high-probability setups and risk management.'],
            ['02', 'Strict Risk Protocol', 'Capital preservation is our highest priority. We use a standardized RR 1:2 to 1:3 model for consistent growth.'],
            ['03', 'Institutional Clarity', 'Learn to read the institutional footprint via liquidity sweeps and M5 market structure, specifically on XAU/USD.'],
        ];
        foreach($philosophy as $item): ?>
        <div class="group p-8 rounded-premium hover:bg-gray-50 transition-colors">
            <div class="w-14 h-14 bg-primary-soft text-primary rounded-2xl flex items-center justify-center font-bold text-2xl mb-6 group-hover:scale-110 transition-transform"><?php echo $item[0]; ?></div>
            <h3 class="text-2xl font-bold mb-4"><?php echo $item[1]; ?></h3>
            <p class="text-text-sec leading-relaxed"><?php echo $item[2]; ?></p>
        </div>
        <?php endforeach; ?>
    </div>
</section>

<!-- 3. FEATURED BLOGS -->
<section class="py-24 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4">
        <div class="flex justify-between items-end mb-16">
            <div>
                <h2 class="text-5xl font-bold mb-4">Educational Intelligence</h2>
                <p class="text-gray-500 max-w-xl leading-relaxed">Deep dives into the psychology and mechanics of professional scalping. No hype, just reality.</p>
            </div>
            <a href="/blog" class="text-primary font-bold border-b-2 border-primary/20 hover:border-primary transition-all pb-1 mb-2">Explore All Articles</a>
        </div>
        <div class="grid md:grid-cols-3 gap-10">
            <?php
            $blogs = new WP_Query(array('post_type' => 'post', 'posts_per_page' => 3));
            if ($blogs->have_posts()) : while ($blogs->have_posts()) : $blogs->the_post();
            ?>
            <article class="flex flex-col group relative bg-white p-6 rounded-3xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div class="aspect-video rounded-2xl overflow-hidden mb-6 bg-gray-100 border border-gray-100">
                    <?php if (has_post_thumbnail()): the_post_thumbnail('large', ['class' => 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500']); else: ?>
                    <div class="w-full h-full bg-primary-soft flex items-center justify-center text-primary/20">
                         <svg width="40" height="40" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"></path></svg>
                    </div>
                    <?php endif; ?>
                </div>
                <span class="text-xs font-bold text-primary uppercase mb-3 flex items-center">
                    <span class="w-1.5 h-1.5 bg-primary rounded-full mr-2 animate-pulse"></span> 
                    <?php 
                    $cats = get_the_category();
                    echo !empty($cats) ? $cats[0]->name : 'Trading Strategy'; 
                    ?>
                </span>
                <h3 class="text-xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
                <p class="text-text-sec text-sm line-clamp-2 mb-6"><?php echo get_the_excerpt(); ?></p>
                <a href="<?php the_permalink(); ?>" class="mt-auto font-bold text-sm text-primary flex items-center">Read Insight <span class="ml-2 group-hover:translate-x-1 transition-transform">→</span></a>
            </article>
            <?php endwhile; wp_reset_postdata(); else: ?>
                <!-- Highly polished premium mockup trading blogs as fallback for fresh installs -->
                <?php 
                $mock_blogs = [
                    [
                        'title' => 'The Anatomy of a Liquidity Sweep on Gold (XAU/USD)',
                        'cat' => 'Market Structure',
                        'excerpt' => 'How to identify high-probability institutional pools and avoid getting trapped on the wrong side of the daily range...',
                        'date' => 'June 15, 2026',
                        'tag' => 'M5 Strategy'
                    ],
                    [
                        'title' => 'Why Risk-to-Reward Ratio is the Only Math that Matters',
                        'cat' => 'Risk Management',
                        'excerpt' => 'Stop trying to be right 90% of the time. Learn the actual mathematical probability behind maintaining a robust 1:3 RR expectancy...',
                        'date' => 'June 14, 2026',
                        'tag' => 'Discipline'
                    ],
                    [
                        'title' => 'The Psychology of Scalping Lower Timeframes (M5/M1)',
                        'cat' => 'Trading Psychology',
                        'excerpt' => 'Overcoming professional fatigue, maintaining clinical executing protocols, and training your brain to follow mathematical edges...',
                        'date' => 'June 12, 2026',
                        'tag' => 'Mindset'
                    ]
                ];
                foreach($mock_blogs as $i => $mb): ?>
                <article class="flex flex-col group relative bg-white p-6 rounded-3xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                    <!-- Elegant Abstract Vector Header/thumbnail -->
                    <div class="aspect-video rounded-2xl overflow-hidden mb-6 bg-gradient-to-br from-[#0B0F19] to-[#122336] p-6 flex flex-col justify-between text-white relative">
                        <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
                        <div class="flex justify-between items-center z-10">
                            <span class="text-[9px] font-mono bg-white/10 px-2 py-0.5 rounded text-gray-300 font-bold"><?php echo $mb['tag']; ?></span>
                            <span class="text-[10px] font-mono text-primary font-bold">KARA FX</span>
                        </div>
                        <!-- Simple visual graph representing the article concept -->
                        <div class="h-10 w-full flex items-end justify-between z-10 opacity-60">
                            <?php for($j=0; $j<8; $j++): ?>
                                <div class="w-3 bg-primary" style="height: <?php echo ($i == 0 ? [40, 60, 50, 75, 55, 90, 80, 100][$j] : ($i == 1 ? [80, 70, 90, 60, 85, 50, 65, 40][$j] : [30, 45, 60, 50, 75, 90, 85, 95][$j])); ?>%; opacity: <?php echo 0.2 + ($j * 0.1); ?>%"></div>
                            <?php endfor; ?>
                        </div>
                    </div>
                    
                    <span class="text-xs font-bold text-primary uppercase mb-3 flex items-center">
                        <span class="w-1.5 h-1.5 bg-primary rounded-full mr-2 animate-pulse"></span> 
                        <?php echo $mb['cat']; ?>
                    </span>
                    <h3 class="text-xl font-bold mb-4 group-hover:text-primary transition-colors leading-snug">
                        <a href="#"><?php echo $mb['title']; ?></a>
                    </h3>
                    <p class="text-text-sec text-sm leading-relaxed mb-6 line-clamp-3">
                        <?php echo $mb['excerpt']; ?>
                    </p>
                    <div class="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center text-xs">
                        <span class="font-mono text-gray-400"><?php echo $mb['date']; ?></span>
                        <span class="text-primary font-bold hover:translate-x-1 transition-transform">Read Insight →</span>
                    </div>
                </article>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </div>
</section>

<!-- 4. EBOOK FEATURED -->
<section class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4">
        <div class="bg-primary rounded-[48px] p-12 md:p-24 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between shadow-2xl shadow-primary/20">
            <div class="relative z-10 max-w-2xl text-center md:text-left">
                <h2 class="text-5xl md:text-6xl font-bold mb-8 leading-tight">Your Institutional Roadmap.</h2>
                <p class="text-primary-soft/80 text-xl mb-12 leading-relaxed">
                    Get "The Probability Engine" — the definitive guide to mastering XAU/USD M5 Scalping with clinical precision and professional discipline.
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                    <a href="/ebook" class="bg-white text-primary px-10 py-5 rounded-premium font-bold hover:bg-gray-100 transition-all shadow-xl text-center">
                        Explore eBook Details
                    </a>
                </div>
            </div>
            <div class="mt-16 md:mt-0 relative z-10">
                <div class="w-72 h-96 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 rotate-6 flex flex-col items-center justify-center p-8 shadow-2xl">
                     <span class="text-7xl font-black opacity-20 mb-4 font-mono">FX</span>
                     <p class="text-center font-bold text-lg tracking-wider font-mono">THE PROBABILITY ENGINE</p>
                </div>
            </div>
            <div class="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
            <div class="absolute -bottom-40 -left-40 w-96 h-96 bg-black/10 rounded-full blur-3xl"></div>
        </div>
    </div>
</section>

<!-- 5. TRADING JOURNAL PREVIEW -->
<section class="py-24 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-16">
            <h2 class="text-5xl font-bold mb-4">Latest Execution Journal</h2>
            <p class="text-text-sec max-w-2xl mx-auto font-light">Transparency in action. Real trades, real logic, real probability outcomes.</p>
        </div>
        <div class="grid md:grid-cols-2 gap-8">
            <?php
            $journals = new WP_Query(array('post_type' => 'trading_journal', 'posts_per_page' => 4));
            if ($journals->have_posts()) : while ($journals->have_posts()) : $journals->the_post();
            ?>
            <div class="bg-white p-8 rounded-premium border border-gray-100 hover:shadow-xl transition-all group">
                <div class="flex justify-between items-start mb-6">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1"><?php the_date(); ?></span>
                        <h3 class="text-2xl font-bold group-hover:text-primary transition-colors leading-tight"><?php the_title(); ?></h3>
                    </div>
                    <?php 
                    $res = strtolower(get_post_meta(get_the_ID(), 'trade_result', true));
                    if (!$res) $res = 'PENDING';
                    $cls = $res == 'win' ? 'bg-green-100 text-green-700' : ($res == 'loss' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700');
                    ?>
                    <span class="px-4 py-1.5 rounded-full text-xs font-bold <?php echo $cls; ?>"><?php echo strtoupper($res); ?></span>
                </div>
                <div class="grid grid-cols-2 gap-4 mb-6">
                    <div class="bg-gray-50 p-4 rounded-xl text-center"><span class="text-[10px] text-gray-400 block pb-1 font-bold">Session</span><span class="font-bold"><?php $s = get_post_meta(get_the_ID(), 'trade_session', true); echo $s ? $s : 'N/A'; ?></span></div>
                    <div class="bg-gray-50 p-4 rounded-xl text-center"><span class="text-[10px] text-gray-400 block pb-1 font-bold">RR Ratio</span><span class="font-bold"><?php $rr = get_post_meta(get_the_ID(), 'trade_rr', true); echo $rr ? $rr : '1:2'; ?></span></div>
                </div>
                <a href="<?php the_permalink(); ?>" class="text-primary font-bold text-sm block text-center border-t pt-4 hover:translate-x-1 transition-transform">Review Strategy →</a>
            </div>
            <?php endwhile; wp_reset_postdata(); else: ?>
                <!-- Highly polished mockup trades as fallback for fresh installs -->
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
                    ]
                ];
                foreach($mock_journals as $mj): 
                    $cls = $mj['result'] == 'WIN' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
                ?>
                <div class="bg-white p-8 rounded-premium border border-gray-100 hover:shadow-2xl transition-all group relative duration-300">
                    <div class="flex justify-between items-start mb-6">
                        <div>
                            <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1"><?php echo $mj['date']; ?></span>
                            <h3 class="text-2xl font-bold group-hover:text-primary transition-colors leading-tight"><?php echo $mj['title']; ?></h3>
                        </div>
                        <span class="px-4 py-1.5 rounded-full text-xs font-black tracking-widest <?php echo $cls; ?>"><?php echo $mj['result']; ?></span>
                    </div>
                    
                    <p class="text-text-sec text-sm leading-relaxed mb-6 line-clamp-3">
                        <?php echo $mj['desc']; ?>
                    </p>
                    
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
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </div>
</section>

<!-- 6. FAQ SECTION -->
<section class="py-24 bg-white">
    <div class="max-w-4xl mx-auto px-4">
        <h2 class="text-4xl font-bold text-center mb-16">Intelligence FAQ</h2>
        <div class="space-y-4">
            <?php 
            $faqs = [
                ['Mengapa XAU/USD M5 Scalping?', 'Gold menawarkan likuiditas tinggi. Timeframe M5 memberikan konfirmasi struktur yang sangat presisi untuk RR tinggi.'],
                ['Berapa risiko per trade yang disarankan?', 'Saya menyarankan risiko 0.5% - 1% per posisi untuk menjaga kestabilan psikologi dan drawdown.'],
                ['Apakah pemula bisa mengikuti?', 'Tentu, namun fokus saya adalah edukasi "Mengapa" market bergerak, bukan sekadar sinyal.'],
            ];
            foreach($faqs as $faq): ?>
            <div class="bg-gray-50 p-8 rounded-3xl border border-gray-50">
                <h4 class="text-xl font-bold mb-3"><?php echo $faq[0]; ?></h4>
                <p class="text-text-sec leading-relaxed"><?php echo $faq[1]; ?></p>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<?php get_footer(); ?>
