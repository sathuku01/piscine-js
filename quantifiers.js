const every = (arr, func) => {
    for (const a of arr) {
        if (!func(a, arr)) {
            return false
        }
    }
    return true
}

const none = (arr, func) => {
     for (const elem of arr)
        if (!func(elem , arr)) return false
     return true
}

const some = (arr, func) => {
    for (const elem of arr)
        if (func(elem, arr)) return false
    return true
}