class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let left = 0;
        let right = nums.length - 1;

        while (left <= right) {
            // Calculate the middle index without risking integer overflow
            const mid = Math.floor(left + (right - left) / 2);

            if (nums[mid] === target) {
                return mid; // Target found, return its index
            }

            if (nums[mid] < target) {
                left = mid + 1; // Discard the left half
            } else {
                right = mid - 1; // Discard the right half
            }
        }

        return -1; // Target is not in the numsay
    }
}

// [0,1,2,3,4,5,6,7,8,9,10]
// divide numsay length in two
