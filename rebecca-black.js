function isFriday(date) {
   return  date.getDay() === 5;

}

function isWeekend(date) {

    return date.getDay() === 6 || date.getDay() == 0;

}

function isLeapYear(date) {
    if (date.getMonth() % 4 !== 0) {
        return false
    } else if (date.getMonth() % 4 === 0 && date.getMonth() % 100 === 0) {
        return true
    } else if (date.getMonth() % 100 === 0 && date.getMonth() % 400 === 0){
        return true
    } else {
        return false
    }
}
console.log(isWeekend(new Date("2026-05-03"))); 