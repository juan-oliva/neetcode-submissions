class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        // O(nˆ2)
        // let maxProfit = 0
        // for (let buy = 0; buy < prices.length - 1; buy++) {
        //     for (let sell = buy + 1; sell < prices.length; sell++) {
        //        maxProfit = Math.max(maxProfit, prices[sell] - prices[buy])
        //     }
        // }
        // return maxProfit
        
        // O(n)
        let buy = 0
        let maxProfit = 0

        for(let sell = 1; sell < prices.length; sell++) {
            if(prices[sell] < prices[buy]) {
                buy = sell
            } else {
                maxProfit = Math.max(maxProfit, prices[sell] - prices[buy])
            }
        }
        return maxProfit
    }
}
// [10,1,5,6,7,1]

// max_profit = sell - buy

// i = 0 -> prices[i] -> 10 (buy)
// j = 1 -> prices[j] -> 1  (sell)
// j = 2 -> prices[j] -> 5  (sell)
// j = 3 -> prices[j] -> 6  (sell)
// j = 4 -> prices[j] -> 7  (sell)
// j = 5 -> prices[j] -> 1  (sell)

// max_profit = 1 - 10 = -9
// max_profit = 5 - 10 = -5
// max_profit = 6 - 10 = -4
// max_profit = 7 - 10 = -3
// max_profit = 1 - 10 = -9

// i = 1 -> prices[i] -> 1 (buy)    // best day for buying
// j = 2 -> prices[j] -> 5  (sell)
// j = 3 -> prices[j] -> 6  (sell)
// j = 4 -> prices[j] -> 7  (sell)  // best day for selling
// j = 5 -> prices[j] -> 1  (sell)

// max_profit = 5 - 1 = 4
// max_profit = 6 - 1 = 5
// max_profit = 7 - 1 = 6
// max_profit = 1 - 1 = 0
