import fs from 'fs';
import path from 'path';

// This script generates a massive WXR (WordPress eXtended RSS) file 
// containing the 100 blog posts, 100 journals, 100 ebooks, and 100 backtests.

export function generateWXRContent() {
    let items = '';
    
    // Base time: June 15, 2026
    const baseTimeMs = new Date('2026-06-15T12:00:00Z').getTime();

    // 1. 100 Blog Posts (wp:post_type = post)
    for (let i = 1; i <= 100; i++) {
        const timeOffset = i * 6 * 60 * 60 * 1000; // Subtract 6 hours per post to distribute them beautifully
        const date = new Date(baseTimeMs - timeOffset);
        const dateStr = date.toISOString().replace('T', ' ').substring(0, 19);
        const pubDateStr = date.toUTCString();
        const categoryName = i % 3 === 0 ? 'Market Structure' : (i % 3 === 1 ? 'Risk Management' : 'Trading Psychology');
        const categorySlug = i % 3 === 0 ? 'market-structure' : (i % 3 === 1 ? 'risk-management' : 'trading-psychology');

        items += `
        <item>
            <title><![CDATA[Advanced M5 Scalping Intelligence: Part ${i}]]></title>
            <link>https://karafx.com/blog/m5-scalping-${i}</link>
            <pubDate>${pubDateStr}</pubDate>
            <dc:creator><![CDATA[Kara FX]]></dc:creator>
            <guid isPermaLink="false">https://karafx.com/blog/m5-scalping-${i}</guid>
            <description></description>
            <content:encoded><![CDATA[
                <h2>Mastering the M5 Timeframe - Stage ${i}</h2>
                <p>This is a comprehensive deep dive into XAU/USD behavior. In part ${i} of this series, we explore the institutional footprint of liquidity sweeps during the session.</p>
                <p>Trading is a game of statistics, probability, and discipline. When scalping gold, the M5 timeframe provides the granularity needed to identify precise entry points with tight risk management.</p>
                <h3>Psychology of the Session</h3>
                <p>Maintain your edge by respecting the plan. A professional trader doesn't react to every candle; they wait for the confluence of structure and liquidity.</p>
            ]]></content:encoded>
            <excerpt:encoded><![CDATA[Meticulous breakdown of institutional footprint and liquidity pools during XAU/USD sessions.]]></excerpt:encoded>
            <wp:post_id>${1000 + i}</wp:post_id>
            <wp:post_date><![CDATA[${dateStr}]]></wp:post_date>
            <wp:post_date_gmt><![CDATA[${dateStr}]]></wp:post_date_gmt>
            <wp:comment_status><![CDATA[closed]]></wp:comment_status>
            <wp:ping_status><![CDATA[closed]]></wp:ping_status>
            <wp:post_name><![CDATA[m5-scalping-part-${i}]]></wp:post_name>
            <wp:status><![CDATA[publish]]></wp:status>
            <wp:post_parent>0</wp:post_parent>
            <wp:menu_order>0</wp:menu_order>
            <wp:post_type><![CDATA[post]]></wp:post_type>
            <wp:is_sticky>0</wp:is_sticky>
            <category domain="category" nicename="${categorySlug}"><![CDATA[${categoryName}]]></category>
        </item>`;
    }

    // 2. 100 Trading Journals (wp:post_type = trading_journal)
    for (let i = 1; i <= 100; i++) {
        const timeOffset = i * 12 * 60 * 60 * 1000; // Subtract 12 hours per journal entry
        const date = new Date(baseTimeMs - timeOffset);
        const dateStr = date.toISOString().replace('T', ' ').substring(0, 19);
        const pubDateStr = date.toUTCString();
        
        const result = i % 3 === 0 ? 'LOSS' : 'WIN';
        const session = i % 3 === 0 ? 'New York' : (i % 3 === 1 ? 'London' : 'Asia');
        const rr = i % 3 === 0 ? '1:2.0' : (i % 3 === 1 ? '1:3.4' : '1:2.8');

        items += `
        <item>
            <title><![CDATA[XAU/USD M5 Scalp Execution #${i}]]></title>
            <link>https://karafx.com/journal/trade-${i}</link>
            <pubDate>${pubDateStr}</pubDate>
            <dc:creator><![CDATA[Kara FX]]></dc:creator>
            <guid isPermaLink="false">https://karafx.com/journal/trade-${i}</guid>
            <description></description>
            <content:encoded><![CDATA[
                <p>Detailed analysis of the trade execution #${i}. This setup was based on a liquidity sweep of the Asian range during the early ${session} session, driving the trade with high expectancy.</p>
                <p>Execution of institutional principles on the M5 chart. Standardized stop loss set according to strict mathematical ratios.</p>
            ]]></content:encoded>
            <excerpt:encoded><![CDATA[Detailed analysis of the trade execution #${i} on the gold market.]]></excerpt:encoded>
            <wp:post_id>${2000 + i}</wp:post_id>
            <wp:post_date><![CDATA[${dateStr}]]></wp:post_date>
            <wp:post_date_gmt><![CDATA[${dateStr}]]></wp:post_date_gmt>
            <wp:comment_status><![CDATA[closed]]></wp:comment_status>
            <wp:ping_status><![CDATA[closed]]></wp:ping_status>
            <wp:post_name><![CDATA[xauusd-m5-scalp-execution-${i}]]></wp:post_name>
            <wp:status><![CDATA[publish]]></wp:status>
            <wp:post_parent>0</wp:post_parent>
            <wp:menu_order>0</wp:menu_order>
            <wp:post_type><![CDATA[trading_journal]]></wp:post_type>
            <wp:is_sticky>0</wp:is_sticky>
            <wp:postmeta>
                <wp:meta_key><![CDATA[trade_result]]></wp:meta_key>
                <wp:meta_value><![CDATA[${result}]]></wp:meta_value>
            </wp:postmeta>
            <wp:postmeta>
                <wp:meta_key><![CDATA[trade_session]]></wp:meta_key>
                <wp:meta_value><![CDATA[${session}]]></wp:meta_value>
            </wp:postmeta>
            <wp:postmeta>
                <wp:meta_key><![CDATA[trade_rr]]></wp:meta_key>
                <wp:meta_value><![CDATA[${rr}]]></wp:meta_value>
            </wp:postmeta>
        </item>`;
    }

    // 3. 100 eBooks (wp:post_type = ebook)
    for (let i = 1; i <= 100; i++) {
        const timeOffset = i * 24 * 60 * 60 * 1000;
        const date = new Date(baseTimeMs - timeOffset);
        const dateStr = date.toISOString().replace('T', ' ').substring(0, 19);
        const pubDateStr = date.toUTCString();
        const cat = i % 2 === 0 ? 'Premium Strategy' : 'Psychology';

        items += `
        <item>
            <title><![CDATA[The Probability Engine: Volume ${i}]]></title>
            <link>https://karafx.com/ebook/volume-${i}</link>
            <pubDate>${pubDateStr}</pubDate>
            <dc:creator><![CDATA[Kara FX]]></dc:creator>
            <guid isPermaLink="false">https://karafx.com/ebook/volume-${i}</guid>
            <description></description>
            <content:encoded><![CDATA[
                <p>A complete institutional guide to mastering lower timeframe gold scalping. Volume ${i} is part of the comprehensive masterclass syllabus.</p>
            ]]></content:encoded>
            <excerpt:encoded><![CDATA[Syllabus guide to lower timeframe gold scalping.]]></excerpt:encoded>
            <wp:post_id>${3000 + i}</wp:post_id>
            <wp:post_date><![CDATA[${dateStr}]]></wp:post_date>
            <wp:post_date_gmt><![CDATA[${dateStr}]]></wp:post_date_gmt>
            <wp:comment_status><![CDATA[closed]]></wp:comment_status>
            <wp:ping_status><![CDATA[closed]]></wp:ping_status>
            <wp:post_name><![CDATA[the-probability-engine-volume-${i}]]></wp:post_name>
            <wp:status><![CDATA[publish]]></wp:status>
            <wp:post_parent>0</wp:post_parent>
            <wp:menu_order>0</wp:menu_order>
            <wp:post_type><![CDATA[ebook]]></wp:post_type>
            <wp:is_sticky>0</wp:is_sticky>
            <wp:postmeta>
                <wp:meta_key><![CDATA[ebook_category]]></wp:meta_key>
                <wp:meta_value><![CDATA[${cat}]]></wp:meta_value>
            </wp:postmeta>
        </item>`;
    }

    // 4. 100 Backtests (wp:post_type = backtest)
    for (let i = 1; i <= 100; i++) {
        const timeOffset = i * 8 * 60 * 60 * 1000;
        const date = new Date(baseTimeMs - timeOffset);
        const dateStr = date.toISOString().replace('T', ' ').substring(0, 19);
        const pubDateStr = date.toUTCString();
        
        const res = i % 4 === 0 ? 'loss' : 'win';
        const winSize = i % 4 === 0 ? '-1.0R' : (i % 4 === 1 ? '+3.5R' : (i % 4 === 2 ? '+2.8R' : '+4.0R'));

        items += `
        <item>
            <title><![CDATA[Historical Scenario: Sample Execution Run #${i}]]></title>
            <link>https://karafx.com/backtest/scenario-${i}</link>
            <pubDate>${pubDateStr}</pubDate>
            <dc:creator><![CDATA[Kara FX]]></dc:creator>
            <guid isPermaLink="false">https://karafx.com/backtest/scenario-${i}</guid>
            <description></description>
            <content:encoded><![CDATA[
                <p>Data-driven simulation testing on gold (XAU/USD). Executing systematic triggers and verifying institutional order block mitigation parameters under high historical stress.</p>
            ]]></content:encoded>
            <excerpt:encoded><![CDATA[Data-driven backtest simulation run #${i} on XAU/USD.]]></excerpt:encoded>
            <wp:post_id>${4000 + i}</wp:post_id>
            <wp:post_date><![CDATA[${dateStr}]]></wp:post_date>
            <wp:post_date_gmt><![CDATA[${dateStr}]]></wp:post_date_gmt>
            <wp:comment_status><![CDATA[closed]]></wp:comment_status>
            <wp:ping_status><![CDATA[closed]]></wp:ping_status>
            <wp:post_name><![CDATA[backtest-scenario-execution-run-${i}]]></wp:post_name>
            <wp:status><![CDATA[publish]]></wp:status>
            <wp:post_parent>0</wp:post_parent>
            <wp:menu_order>0</wp:menu_order>
            <wp:post_type><![CDATA[backtest]]></wp:post_type>
            <wp:is_sticky>0</wp:is_sticky>
            <wp:postmeta>
                <wp:meta_key><![CDATA[backtest_result]]></wp:meta_key>
                <wp:meta_value><![CDATA[${res}]]></wp:meta_value>
            </wp:postmeta>
            <wp:postmeta>
                <wp:meta_key><![CDATA[backtest_win_size]]></wp:meta_key>
                <wp:meta_value><![CDATA[${winSize}]]></wp:meta_value>
            </wp:postmeta>
        </item>`;
    }

    return `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:excerpt="http://wordpress.org/export/1.2/excerpt/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:wfw="http://wellformedweb.org/CommentAPI/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:wp="http://wordpress.org/export/1.2/">
    <channel>
        <title>KARA FX Content Import</title>
        <link>https://karafx.com</link>
        <description>Production Ready Content</description>
        <pubDate>Mon, 15 Jun 2026 12:00:00 +0000</pubDate>
        <language>en-US</language>
        <wp:wxr_version>1.2</wp:wxr_version>
        ${items}
    </channel>
</rss>`;
}
