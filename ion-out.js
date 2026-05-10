function ionOut(str) {

    const regex = /(\w+)(t)(?=ion)/g
    let result = str.match(regex)

    return result || []
}