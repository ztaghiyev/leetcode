/**
 * @param {number} x
 * @return {number}
 */
var reverse = function (x) {
    let reversedAbs = Number.parseInt(Array.from(x.toString()).reverse().join(''));
    const reversed = (x >= 0 ? 1 : -1) * reversedAbs;
    if ((reversed > (2 ** 31) - 1) || (reversed < (-1 * (2 ** 31)))) return 0; 
    return reversed;
};

