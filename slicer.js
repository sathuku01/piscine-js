function slice(original, start = 0, end = original.length) {
  const length = original.length;

  start = start < 0 ? Math.max(length + start, 0) : Math.min(start, length);
  end = end < 0 ? Math.max(length + end, 0) : Math.min(end, length);

  let result = Array.isArray(original) ? [] : "";

  for (let i = start; i < end; i++) {
    if (Array.isArray(original)) {
      result.push(original[i]);
    } else {
      result += original[i];  
    }

  }

  return result;
}

// // Examples
// console.log(slice([1, 2, 3, 4, 5], 1, 4)); // [2, 3, 4]
// console.log(slice("Hello World", 0, 5));   // "Hello"
// console.log(slice([1, 2, 3, 4], -2));      // [3, 4]
// console.log(slice("JavaScript", -6, -3));  // "Scr"