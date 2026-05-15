const longWords = (arr) => 
    arr.every((a, e) => a.length >= 5)

const oneLongWord = (arr) => 
    arr.some((a, e) => a.length >= 10)

const noLongWords = (arr) => 
    arr.every((a, e) => a.length >= 7 ? false : true)

