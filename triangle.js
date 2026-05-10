function triangle(str, num){
    let x = "";
    for (let i = 1; i <= num; i++) {
        for (let j = 0; j < i; j++) {
            x += str;
        }
        if (i !== num) {
            x += "\n";
        }
    }
    return x;
}

// console.log(triangle("*", 5));