
function addWeek(date) {
  const epoch = new Date("0001-01-01T00:00:00Z");
  
  // Calculate total days elapsed; ignoring timezone issues for absolute calendar days)
  const msPerDay = 1000 * 60 * 60 * 24;
  const daysSinceEpoch = Math.floor((date.getTime() - epoch.getTime()) / msPerDay);
  
  // Map to 14-day cycle
  const dayIndex = ((daysSinceEpoch % 14) + 14) % 14;
  
  const dayNames = [
    "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
    "secondMonday", "secondTuesday", "secondWednesday", "secondThursday",
    "secondFriday", "secondSaturday", "secondSunday"
  ];
  
  return dayNames[dayIndex];
}


function timeTravel({ date, hour, minute, second }) {
  // Create a copy to avoid mutating the original
  const newDate = new Date(date.getTime());
  newDate.setHours(hour);
  newDate.setMinutes(minute);
  newDate.setSeconds(second);
  return newDate;
}

const futureDate = timeTravel({
  date: new Date("2020-05-29 23:25:22"),
  hour: 21,
  minute: 22,
  second: 22,
});

