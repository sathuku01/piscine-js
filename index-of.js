function indexOf(arr , str) {
    for (let i = 0; i < arr.length; i ++ ) {
        if (arr[i] === str) {
            return i;
        }
    }

    return -1;
}


function lastIndexOf(arr, str) {
    for (let i = arr.length -1; i >= 0; i--) {
        if (arr[i] === str) {
            return i;
        }
    }
    return -1;
}

const includes = (arr, str) => indexOf(arr, str) !== -1 ? true : false
     

// const fruits = ['apple', 'orange', 'banana', 'apple'];

// // console.log(include(fruits, 'peat'));  // 0 (returns first occurrence)
// // console.log(lastIndexof(fruits, 'banana'));   // -1 (not found)
// // // console.log(fruits.indexof('apple', -1)); 