function reverse(item) {
    let result = "";

    for (let i = 0; i < item.length; i++ ) {
        result = item[i] + result;
    }
    return result;
}

// console.log(reverse(["hellow", "there\n", "baby ", "girl"]));