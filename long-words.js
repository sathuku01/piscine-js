const longWords = (arr) => 
    arr.every((a, e) => a.length >= 5)

const onelongWord = (arr) => 
    arr.some((a, e) => a.length >= 10)

const nolongWords = (arr) => 
    arr.every((a, e) => a.length >= 7 ? false : true)

