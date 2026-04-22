/**
 * Data Catalog Project Starter Code - SEA Stage 2
 *
 * This file is where you should be doing most of your work. You should
 * also make changes to the HTML and CSS files, but we want you to prioritize
 * demonstrating your understanding of data structures, and you'll do that
 * with the JavaScript code you write in this file.
 *
 * The comments in this file are only to help you learn how the starter code
 * works. The instructions for the project are in the README. That said, here
 * are the three things you should do first to learn about the starter code:
 * - 1 - Change something small in index.html or style.css, then reload your
 *    browser and make sure you can see that change.
 * - 2 - On your browser, right click anywhere on the page and select
 *    "Inspect" to open the browser developer tools. Then, go to the "console"
 *    tab in the new window that opened up. This console is where you will see
 *    JavaScript errors and logs, which is extremely helpful for debugging.
 *    (These instructions assume you're using Chrome, opening developer tools
 *    may be different on other browsers. We suggest using Chrome.)
 * - 3 - Add another string to the titles array a few lines down. Reload your
 *    browser and observe what happens. You should see a fourth "card" appear
 *    with the string you added to the array, but a broken image.
 *
 */

const strategies = [
  {
    name: "Bull Flag",
    type: "Technical",
    market: "Futures",
    timeframe: "Intraday",
    risk: "Medium",
    description: "A continuation pattern after a strong bullish move, followed by a brief consolidation. Traders enter on a breakout above the flag's upper trendline."
  },
  {
    name: "Bear Flag",
    type: "Technical",
    market: "Futures",
    timeframe: "Intraday",
    risk: "Medium",
    description: "The bearish counterpart to the bull flag. Price consolidates in an upward channel after a sharp drop, then breaks down."
  },
  {
    name: "Breakout Trading",
    type: "Technical",
    market: "Futures",
    timeframe: "Intraday",
    risk: "Medium",
    description: "Entering a position when price moves outside a defined support or resistance level with increased volume. The idea is that a breakout signals the start of a new trend."
  },
  {
    name: "Mean Reversion",
    type: "Statistical",
    market: "Stocks",
    timeframe: "Swing",
    risk: "Low",
    description: "Based on the idea that asset prices tend to revert to their historical average over time. Traders buy oversold assets and sell overbought ones, betting on a return to the mean."
  },
  {
    name: "Trend Following",
    type: "Technical",
    market: "Futures",
    timeframe: "Swing",
    risk: "Medium",
    description: "A strategy that aims to capture gains by riding momentum in a particular direction. Traders use moving averages or trendlines to identify and follow the prevailing trend."
  },
  {
    name: "Iron Condor",
    type: "Options",
    market: "Options",
    timeframe: "Monthly",
    risk: "Low",
    description: "A neutral options strategy that profits when the underlying asset stays within a defined range. Involves selling an OTM call spread and an OTM put spread simultaneously."
  },
  {
    name: "Covered Call",
    type: "Options",
    market: "Options",
    timeframe: "Monthly",
    risk: "Low",
    description: "Selling a call option against a long stock position to generate income. Caps upside potential but reduces the effective cost basis of the position over time."
  },
  {
    name: "Straddle",
    type: "Options",
    market: "Options",
    timeframe: "Event-Driven",
    risk: "High",
    description: "Buying both a call and put at the same strike and expiration. Profits when the underlying makes a large move in either direction. Often used around earnings or macro events."
  },
  {
    name: "Scalping",
    type: "Technical",
    market: "Futures",
    timeframe: "Intraday",
    risk: "High",
    description: "A high-frequency strategy that captures small price movements many times per session. Requires tight spreads, fast execution, and strict discipline on entries and exits."
  },
  {
    name: "VWAP Reversion",
    type: "Technical",
    market: "Futures",
    timeframe: "Intraday",
    risk: "Low",
    description: "Trading price back toward the Volume Weighted Average Price when it deviates significantly. VWAP acts as a dynamic support/resistance level used heavily by institutional traders."
  },
  {
    name: "Opening Range Breakout",
    type: "Technical",
    market: "Futures",
    timeframe: "Intraday",
    risk: "Medium",
    description: "Defining the high and low of the first 15-30 minutes of the session as the opening range, then trading breakouts above or below that range for the rest of the day."
  },
  {
    name: "Carry Trade",
    type: "Macro",
    market: "Forex",
    timeframe: "Long-term",
    risk: "Medium",
    description: "Borrowing in a low-interest-rate currency and investing in a high-interest-rate currency to capture the interest rate differential. Popular in pairs like AUD/JPY or NZD/JPY."
  },
  {
    name: "News Trading",
    type: "Fundamental",
    market: "Forex",
    timeframe: "Intraday",
    risk: "High",
    description: "Trading the immediate price reaction to high-impact news events like NFP, CPI, or FOMC decisions. Requires fast execution and an understanding of how markets price in expectations."
  },
  {
    name: "Range Trading",
    type: "Technical",
    market: "Forex",
    timeframe: "Intraday",
    risk: "Low",
    description: "Identifying clear support and resistance levels and buying at support while selling at resistance. Works best in low-volatility, sideways market conditions."
  },
  {
    name: "Momentum Trading",
    type: "Technical",
    market: "Stocks",
    timeframe: "Swing",
    risk: "High",
    description: "Buying assets that have shown strong recent performance and selling those that have underperformed. Based on the empirical observation that trends tend to persist in the short to medium term."
  },
  {
    name: "Gap and Go",
    type: "Technical",
    market: "Stocks",
    timeframe: "Intraday",
    risk: "High",
    description: "Trading stocks that gap up or down significantly at the open. Traders look for continuation of the gap direction, often driven by pre-market catalysts like earnings or news."
  },
  {
    name: "Pairs Trading",
    type: "Statistical",
    market: "Stocks",
    timeframe: "Swing",
    risk: "Low",
    description: "A market-neutral strategy that matches a long position with a short position in two correlated assets. Profits from the convergence of the spread between the two when it diverges."
  },
  {
    name: "Fibonacci Retracement",
    type: "Technical",
    market: "Forex",
    timeframe: "Swing",
    risk: "Medium",
    description: "Using key Fibonacci levels (23.6%, 38.2%, 61.8%) as potential support and resistance zones after a significant price move. Traders look for reversals or continuations at these levels."
  },
  {
    name: "Swing Trading",
    type: "Technical",
    market: "Stocks",
    timeframe: "Swing",
    risk: "Medium",
    description: "Holding positions for several days to weeks to capture medium-term price moves. Combines technical analysis for entry/exit with fundamental awareness for direction bias."
  },
  {
    name: "Arbitrage",
    type: "Statistical",
    market: "Crypto",
    timeframe: "Intraday",
    risk: "Low",
    description: "Exploiting price differences for the same asset across different exchanges or markets. In crypto, this involves buying on one exchange where price is lower and selling where it's higher simultaneously."
  },
  {
    name: "Wyckoff Method",
    type: "Technical",
    market: "Futures",
    timeframe: "Swing",
    risk: "Medium",
    description: "A framework analyzing supply and demand through price and volume. Identifies four phases: accumulation, markup, distribution, and markdown to time entries and exits with institutional logic."
  },
  {
    name: "Dollar Cost Averaging",
    type: "Fundamental",
    market: "Crypto",
    timeframe: "Long-term",
    risk: "Low",
    description: "Investing a fixed amount at regular intervals regardless of price. Reduces the impact of volatility by averaging the cost basis over time. Common in Bitcoin and ETH accumulation strategies."
  },
  {
    name: "Relative Strength Index (RSI) Divergence",
    type: "Technical",
    market: "Forex",
    timeframe: "Swing",
    risk: "Medium",
    description: "Identifying divergence between price action and the RSI indicator. Bullish divergence occurs when price makes lower lows but RSI makes higher lows, signaling a potential reversal."
  },
  {
    name: "Order Block Trading",
    type: "Technical",
    market: "Futures",
    timeframe: "Intraday",
    risk: "Medium",
    description: "Identifying zones where institutional orders were previously filled, which often act as future support or resistance. A core concept in Smart Money Concepts (SMC) trading."
  },
  {
    name: "Liquidity Grab",
    type: "Technical",
    market: "Futures",
    timeframe: "Intraday",
    risk: "High",
    description: "Trading the move after price sweeps above a key high or below a key low to trigger stop losses, then sharply reverses. Based on the idea that institutions hunt liquidity before moving price."
  },
  {
    name: "Breakeven Stop Strategy",
    type: "Risk Management",
    market: "Futures",
    timeframe: "Intraday",
    risk: "Low",
    description: "Moving your stop loss to the entry price once a trade is in profit by a defined amount. Eliminates risk on the trade while allowing profits to run, a key discipline for consistent traders."
  },
  {
    name: "Risk/Reward Filtering",
    type: "Risk Management",
    market: "Futures",
    timeframe: "Intraday",
    risk: "Low",
    description: "Only taking trades where the potential reward is at least 2x or 3x the risk. Ensures that even with a 40-50% win rate, the strategy remains profitable over a large sample of trades."
  }
];

function showCards(data = strategies) {
  const cardContainer = document.getElementById("card-container"); // Grab the container element where all cards will be displayed
  cardContainer.innerHTML = ""; // Clear existing cards

  for (let i = 0; i < data.length; i++) { // Loop through every strategy object in our array
    let strategy = data[i];
    
    // Build an HTML card string using the strategy's data
    const card = `
      <div class="card">
        <h2>${strategy.name}</h2>
        <p><strong>Type:</strong> ${strategy.type}</p>
        <p><strong>Market:</strong> ${strategy.market}</p>
        <p><strong>Timeframe:</strong> ${strategy.timeframe}</p>
        <p><strong>Risk:</strong> ${strategy.risk}</p>
        <p>${strategy.description}</p>
      </div>
    `;
 
    cardContainer.innerHTML += card; // Add the card to the container
  }
}

// Reads the search bar and dropdowns, filters the array, re-renders cards
function filterAndRender() {
  const searchInput = document.getElementById("searchBar").value.toLowerCase();
  const marketValue = document.getElementById("marketFilter").value;
  const riskValue = document.getElementById("riskFilter").value;

  const filteredStrategies = strategies.filter(function(strategy) {
    const matchesSearch = strategy.name.toLowerCase().includes(searchInput);
    const matchesMarket = marketValue === "All" || strategy.market === marketValue;
    const matchesRisk = riskValue === "All" || strategy.risk === riskValue;
    
    return matchesSearch && matchesMarket && matchesRisk;
  });

showCards(filteredStrategies); // Re-render cards with the filtered array
}

// Listen for user interaction and re-filter when anything changes

document.addEventListener("DOMContentLoaded", function() {
  showCards(); // Show all cards on initial load

  document.getElementById("searchBar").addEventListener("input", filterAndRender);
  document.getElementById("marketFilter").addEventListener("change", filterAndRender);
  document.getElementById("riskFilter").addEventListener("change", filterAndRender);
});