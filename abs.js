function isPositive(dig) {
    if (dig > 0) {
        return true; 
    } 
    return false;
}

function abs(dig) {
    if (isPositive(dig) || dig === 0) {
        return dig;
    }
    return -dig;
}