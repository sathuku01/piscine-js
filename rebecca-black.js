function isFriday(date) {
   return  date.getDay() === 5;

}

function isWeekend(date) {

    return date.getDay() === 6 || date.getDay() == 0;

}

function isLeapYear(date) {
    return (date.getYear() % 4 === 0 && date.getYear() % 100 !== 0) || (date.getYear() % 400 === 0);
}

function isLastDayOfMonth(date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  
  const lastDay = new Date(year, month + 1, 0).getDate();
  
  return date.getDate() === lastDay;
}

console.log(isLeapYear(new Date('1804-02-01')))