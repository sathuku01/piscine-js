const is = {
    arr: Array.isArray,
    fun: (n) => typeof n === 'function',
    obj: (n) => typeof n === 'object' && n !== null && !is.fun(n) && !is.arr(n) && !(n instanceof RegExp)
};

function replica(target, ...sources) {
    for (const source of sources) {
        if (!source) continue;
        
        for (const [key, value] of Object.entries(source)) {
            if (is.obj(value)) {
                if (!Object.prototype.hasOwnProperty.call(target, key) || !is.obj(target[key])) {
                    target[key] = {};
                }
                replica(target[key], value);
            } else {
                target[key] = value;
            }
        }
    }
    return target;
}
