class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let start = 0
        let end = numbers.length - 1

        while(start < end) {
            if(numbers[start] + numbers[end] === target) {
                return [start + 1, end + 1]
            } else if(numbers[start] + numbers[end] > target) {
                end--;
            } else {
                start++;
            }
        }
    }
}

// numbers = [-12, -5, 0, 3, 8, 14, 19, 27, 35, 50], target = 22

// start = 0 ✅ (start = 0)
// end = 9 ✅ (end = numbers.length - 1)

// 0 < 9 ? yes ✅               while(start < end)
// -12 + 50 = 22 ? no, 38 ✅    if(numbers[start] + numbers[end] === target)
// 38 > 22 ? yes ✅             if(numbers[start] + numbers[end] > target)
// end = 8 ✅                   end--

// 0 < 8 ? yes ✅               while(start < end)
// -12 + 35 = 22 ? no, 23 ✅    if(numbers[start] + numbers[end] === target)
// 23 > 22 ? yes ✅             if(numbers[start] + numbers[end] > target)
// end = 7 ✅                   end--

// 0 < 7 ? yes ✅               while(start < end)
// -12 + 27 = 22 ? no, 15 ✅    if(numbers[start] + numbers[end] === target)
// 15 > 22 ? no ✅              if(numbers[start] + numbers[end] > target)
// start = 1 ✅                 start++

// 1 < 7 ? yes ✅               while(start < end)
// -5 + 27 = 22 ? yes ✅        if(numbers[start] + numbers[end] === target)
// [2, 8]                       return [start+1, end+1]



