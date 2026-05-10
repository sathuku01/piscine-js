function letterSpaceNumber(str) {
    const myregex = /[a-zA-Z]\s\d(?!\w)/g
    const m=str.match(myregex)
   if (m==null){
    return []
   }
    return  m
}