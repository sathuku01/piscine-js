function matchCron(cronString, date) {
  // Split the cron pattern into an array of 5 individual fields
  const fields = cronString.split(' ');

  // Extract the actual values from the Date object
  const currMin = date.getMinutes();
  const currHr = date.getHours();
  const currDayOfMonth = date.getDate();
  const currMonth = date.getMonth() + 1; // JS months are 0-11, so we add 1
  
  // Convert Sunday (0) to Cron Sunday (7)
  const currDayOfWeek = date.getDay() === 0 ? 7 : date.getDay();

  // Map the date values to match the order of the cron fields
  const dateVals = [
    currMin,
    currHr,
    currDayOfMonth,
    currMonth,
    currDayOfWeek
  ];

  // Compare each field. If any field doesn't match, return false.
  for (let i = 0; i < 5; i++) {
    const cronField = fields[i];
    const dateValue = dateVals[i];

    // If it's a wildcard, it matches anything automatically. Skip to next field.
    if (cronField === '*') {
      continue;
    }console.log(matchCron("9 * * * *", new Date("2020-05-30 18:09:00"))); // true
console.log(matchCron("9 * * * *", new Date("2020-05-30 19:09:00"))); // true
console.log(matchCron("9 * * * *", new Date("2020-05-30 19:21:00"))); // false

    // If the specific number doesn't match the date value, the whole pattern fails.
    if (Number(cronField) !== dateValue) {
      return false;
    }
  }

  // If we checked all 5 fields and nothing failed, it's a match!
  return true;
}