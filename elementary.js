function multiply(a, b) {
    if (a === 0 || b === 0) {
        return 0;
    }

    if (b < 0) {
        return -multiply(a, -b)
    }

    return a + multiply(a, b - 1);
}

function divide(a, b) {
    if (b === 0) {
        return "Division by zero";
    }

    const negative = (a < 0) !== (b < 0);

    a = Math.abs(a);
    b = Math.abs(b);

    function helper(x, y) {
        if (x < y) {
            return 0;
        }

        return 1 + helper(x - y, y);
    }

    let result = helper(a, b);

    if (negative) {
        result = -result;
    }

    return result;
}

function modulo(a, b) {
    if (b === 0) {
        return a;
    }
    a = Math.abs(a); 
    b = Math.abs(b);

    if (a < b) {
        return a;
    }

    return modulo(a - b, b);
}

// console.log(multiply(-5, 3));
// console.log(divide(13, 3));
// console.log(modulo(14, 3));