const invert = (Obj) => {
    const result = {}
    for (let ele of Object.entries(Obj)){
        result[ele[1]] = ele[0]
    }
    return result
}
