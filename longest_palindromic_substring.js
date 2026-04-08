var longestPalindrome = function(s) {
    let longest = '';
    
    for (let i = 0; i < s.length; i = i + 0.5) {
        let j = 0;
        let start = Number.isInteger(i) ? i : Math.floor(i);
        let end = Number.isInteger(i) ? i : Math.ceil(i);
        while ((start - j >= 0) && (end + j < s.length)) {
            if (s[start - j] === s[end + j]) {
                if (end - start + 2 * j + 1 > longest.length) {
                    longest = s.slice(start - j, end + j + 1);
                }
            } else {
                break;
            }
            j++;
        }
    }
    return longest;
};

