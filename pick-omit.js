const pick = (obj, keys) => {
    const result = {};
    for (let key of Object.keys(obj)) {
        let regexp = new RegExp(`^${key}$`);
        if (typeof keys === "string") {
            if (keys.match(regexp)) {
                result[keys] = obj[key];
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

    for (let key of Object.keys(obj)) {
        if (typeof keys === "string") {
            if (keys !== key) {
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

//  const  agent = {
//     firstName: 'James',
//     lastName: 'Bond',
//     age: 25,
//     email: 'jamesbond@hotmail.com',
//   }
// console.log(pick(agent, ['firstName', 'lastName']))