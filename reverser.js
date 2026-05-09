function reverse(item) {
    let result = Array.isArray(item) ? [] : "";


    if (Array.isArray(result)) {
        for (let i =  item.length - 1; i >= 0; i-- ) {
            result.push(item[i])
        }
        return result;
    } else {
        for (let i = 0; i < item.length; i++ ) {
            result = item[i] + result;
        }
        return result;
    }
}

console.log(reverse(123));
console.log(reverse(["hellow", "there", "baby ", "girl"]));