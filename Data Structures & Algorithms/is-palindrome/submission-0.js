class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        if (typeof s !== "string") return false;

        const clean = s.replace(/[^a-z0-9]/gi, '').toLowerCase();

        let start = clean[0]
        let finish = clean[clean.length - 1];
        let i = 0;
        let j = clean.length - 1;

        function check(){
            if (i >= j) {
                return true
            } 
            if(start !== finish) {
                return false
            }
            start = clean[++i]
            finish = clean[--j]
            return check()
        }
        return check()
    }
}