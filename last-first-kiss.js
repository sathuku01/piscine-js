function first(param) {
    return param[0];
}

function last(param) {
    return param[param.length - 1];
}

function kiss(param) {
    let result = [];
    result.push(last(param));
    result.push(first(param));
    return result;
}