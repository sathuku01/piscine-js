function isFriday(date) {
   return  date.getDay() === 5;

}

function isWeekend(date) {

    return date.getDay() === 6 || date.getDay() == 0;

}

function isLeapYear(date) {
    return (date.getMonth() % 4 === 0 && date.getMonth() % 100 !== 0) || (date.getMonth() % 400 === 0);
}

function isLastDayOfMonth(date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  
  const lastDay = new Date(year, month + 1, 0).getDate();
  
  return date.getDate() === lastDay;
}

