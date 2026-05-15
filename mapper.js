const map = (arr, f) => {
    let result = []
    for (let i = 0; i < arr.length; i++) {
        result.push(f(arr[i],i,arr))

    }
    return result
}

const flatMap = (arr,fn) => {
    return [].concat(...map(arr,fn))
}