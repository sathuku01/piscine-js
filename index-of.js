function indexOf(arr , str, start = 0) {
    for (let i = start; i < arr.length; i ++ ) {
        if (arr[i] === str) {
            return i;
        }
    }

    return -1;
}


function lastIndexOf(arr, str, start = arr.length-1) {
    for (let i = start; i >= 0; i--) {
        if (arr[i] === str) {
            return i;
        }
    }
    return -1;
}

const includes = (arr, str) => indexOf(arr, str) !== -1 ? true : false
     

// const fruits = ['apple', 'orange', 'banana', 'apple'];

console.log(lastIndexOf(["t", 0, 0, "t"], "t", 2))
// console.log(includes(fruits, 'peat'));  // 0 (returns first occurrence)
// console.log(lastIndexOf(fruits, 'banana'));   // -1 (not found)
// // // console.log(fruits.indexof('apple', -1)); 