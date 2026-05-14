function filterShortStateName(value) {
    return value.filter((val) => val.length < 7)
}
function filterStartVowel(value) {
    return value.filter((val) => Vowels(val.charAt(0)))
}

function Vowels(s){
    const s1 = s.toLowerCase(s)
    if (s1=='a' || s1=='e' || s1=='i' || s1=='o' || s1=='u'){
        return true
    }
    return false
}

function filter5Vowels(arr){
    return arr.filter((s)=>countV(s,5))
}

function countV(s,k){
    let c=0
    s=s.split('')
    for (let i=0;i<s.length;i++){
        if (Vowels(s[i])){
            c++
        }
    }
    if (c>=k){
        return true
    }
    return false
}

function duplicate(s){
    if (s==''){
        return false
    }
    let v=''
    for (let i=0;i<s.length;i++){
        if (v!='' && Vowels(s[i]) && s[i].toLowerCase()!=v){
            return false
        }
        if (Vowels(s[i])){
            v=s[i].toLowerCase()
        }
    }
    return true
}

function filter1DistinctVowel(arr){
    return arr.filter((s)=> duplicate(s))
}

function multiFilter(arr) {
    arr = arr.filter((item) => {
        let capital = item.capital.length >= 8;
        let name = !/^[aeiou]/i.test(item.name);
        let tag = /[aeiou]/i.test(item.tag);
        let region = item.region !== "South";
        return capital && name && tag && region;
    });
    return arr;
}
