function cutFirst(str) {
  let start = 0;

  while (str[start] === " ") {
    start++;
  }

  start += 2;

  let result = "";

  for (let i = start; i < str.length; i++) {
    result += str[i];
  }

  return result;
}

function cutLast(str) {
    let start = str.length - 1

    while(str[start] === " ") {
        start--
    }

    start -= 2

    let result = ""
    for (let i = start; i >= 0; i--) {
        result += str[i]
    }

    return result
}

function cutFirstLast(str) {
    str = cutFirst(str)
    return cutLast(str)
}

function keepFirst(str) {
    let start = 0

    while (str[start] === " ") {
        start++
    }

    const end =  start + 2
    let result = ""
    for (i = start; i < end; i++ ) {
        if (str[i] !== undefined) {
            result += str[i]
        }
    }
    return result 
}

function keepLast(str) {
    let start = str.length

    while (str[start] === " ") {
        start--
    }

    const end = start - 2
    let result = ""
    for (i = start-1; i >= end; i--) {
        if (str[i] !== undefined) {
            result = str[i] + result
        }
    }
    return result
}


function keepFirstLast(str) {
    let result = keepFirst(str)
    return result + keepLast(str)
}


// console.log(keepFirstLast("heplo"));        // "llo"
// console.log(keepFirstLast("   hello"));     // "llo"
// console.log(keepFirstLast("  JavaScript")); // "vaScript"
// console.log(keepFirstLast("")); 