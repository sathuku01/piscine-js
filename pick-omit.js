const pick = (obj, keys) => {
    const result = {};
    for (let key in obj) {
        let regexp = new RegExp(`^${key}$`);
        if (typeof keys === "string") {
            if (keys.match(regexp)) {
                result[key] = obj[key];
            }
        } else {
            if (keys.includes(key)) {
                result[key] = obj[key];
            }
        }
    }
    return result;

}

const omit = (obj, keys) => {
    const result = {}

    for (let key in obj) {
        if (typeof keys === "string") {
            if (!keys.match(key)) {
                result[key] = obj[key]
            }
        } else {
            if (!keys.includes(key)) {
                result[key] = obj[key]
            }
        } 
    }
    return result
}
