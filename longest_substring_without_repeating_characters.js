var lengthOfLongestSubstring = function(s) {
    let longest = 0, ind = 0, prevInd = 0;
    const charSet = new Set();

    while (ind < s.length) {
        if (charSet.has(s[ind])) {
            if (ind - prevInd > longest) {
                longest = ind - prevInd;
            }
            charSet.clear();
            prevInd = ind = s.indexOf(s[ind], prevInd) + 1;
        } else {
            charSet.add(s[ind]);
            if (ind === s.length - 1) {
                if (ind - prevInd + 1 > longest) {
                    longest = ind - prevInd + 1;
                }   
            }
            ind++;
        }
    }

    return longest;
};

