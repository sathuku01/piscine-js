
function join(arr, sep = "") {
    let str = "";
    for (const ele of arr) {
        str = str + ele + sep
    }
    return str.slice(0, -sep.length)
}

function split(str, sep) {
    const len = str.length
    const arr = []

    if (!str) return ['']
    if (!sep) return [...str]
    for (let i = 0; i < len; i++) {
        if (str.indexOf(sep) == -1) {
            arr.push(str)
            return arr
        }
        arr.push(str.slice(0, str.indexOf(sep)))
        str = str.slice(str.indexOf(sep) + sep.length)
    }
    
    return arr
}