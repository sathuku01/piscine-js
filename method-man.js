function words(str) {
    return str.split(' ');
}

function sentence(arr) {
    return arr.join(" ");
}

function yell(str) {
    return str.toUpperCase();
}

function whisper(str) {
    return "*" +str.toLowerCase() + "*";
}

function capitalize(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (i === 0) {
            result += yell(str[0]);
            continue;
        } else {
            result += str[i].toLowerCase();
        }
    }
    return result; 
}