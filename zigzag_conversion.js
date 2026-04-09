var convert = function (s, numRows) {
    let matrix = [];

    for (let i = 0; i < numRows; i++) {
        matrix.push([]);
    }

    let tickDirection = true;
    let rowCounter = 0;
    for (let i = 0; i < s.length; i++) {
        matrix[rowCounter].push(s[i]);

        rowCounter = (rowCounter + (tickDirection ? 1 : -1)) % numRows;

        if (rowCounter <= 0) {
            tickDirection = true
        } else if (rowCounter >= numRows - 1) {
            tickDirection = false;
        }
    }

    let result = matrix.reduce((acc, curr) => acc + curr.join(''), '');

    return result;
};

