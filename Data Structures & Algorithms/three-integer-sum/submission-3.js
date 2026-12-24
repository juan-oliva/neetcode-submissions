class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        // sort first to apply two pointers
        nums.sort((a, b) => a - b);
        const result = [];

        for (let i = 0; i < nums.length - 2; i++) {
            // skip duplicate values for i
            if (i > 0 && nums[i] === nums[i - 1]) continue;

            let j = i + 1;
            let k = nums.length - 1;
            let t = -nums[i];

            while (j < k) {
                let sum = nums[j] + nums[k];

                if (sum === t) {
                    result.push([nums[i], nums[j], nums[k]]);
                    j++;
                    k--;

                    // skip duplicate values for j and k
                    // this was hard to crack so i got help from ai
                    while (j < k && nums[j] === nums[j - 1]) j++;
                    while (j < k && nums[k] === nums[k + 1]) k--;
                } else if (sum < t) {
                    j++;
                } else {
                    k--;
                }
            }
        }
        return result;
    }
}
