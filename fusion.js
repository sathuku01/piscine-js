function fusion(obj1, obj2) {
    let result = {}

    for (const [key, ele1] of Object.entries(obj1)) {
        let ele2 = obj2[key]

        if (Array.isArray(ele1) && Array.isArray(ele2)) {
            result[key] = ele1.concat(ele2)
        } else if (typeof ele1 === "string" && typeof ele2 === "string") {
            result[key] = ele1 + " " + ele2
        } else if (typeof ele1 === "number" && typeof ele2 === "number") {
            result[key] = ele1 + ele2
        } else if (typeof ele1 === "object" && typeof ele2 === "object") {
            let res = fusion(ele1, ele2)
            result[key] = res
        } else if (ele2 !== undefined && typeof ele1 !== typeof ele2) {
            result[key] = ele2
        }

        if (!(key in result)) result[key] = ele1
    }

    for (const [key, val] of Object.entries(obj2)) {
        if (!(key in result)) result[key] = val
    }

    return result
}