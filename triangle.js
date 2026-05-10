function triangle(str, num){
    let x = "";
    for (let i = 0; i <= num; i++) {
        for (let j = 0; j < i; j++) {
            x += str;
        }
        x += "\n"
    }
    return x;
}

// console.log(triangle("*", 5));