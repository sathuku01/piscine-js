const every = (arr, func) => {
    for (const a of arr) {
        if (!func(a, i, arr)) {
            return false
        }
    }
    return true
}

const none = (arr, func) => {
     for (const elem of arr)
        if (!func(elem, i , arr)) return false
     return true
}

const some = (arr, func) => {
    for (const elem of arr)
        if (func(elem, i , arr)) return true
    return false
}