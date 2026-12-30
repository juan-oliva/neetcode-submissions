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
            const middle = Math.floor(left + (right - left) / 2);

            if(nums[middle] === target) {
                return middle
            }

            if(nums[middle] < target) {
                left = middle + 1
            } else {
                right = middle - 1
            }
        }
        return -1
    }
}

// nums = [-1,0,2,4,6]
// nums length = 5
// middle = 2

// nums = [-1,0,2,4,6,8]
// nums length = 6
// middle = 2.5

// middle = Math.floor(nums.length/2)

