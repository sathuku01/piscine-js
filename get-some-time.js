function firstDayWeek(week, year) {
    year = parseInt(year);

    // January 1st of the given year
    const jan1 = new Date(year, 0, 1);

    // Day of the week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
    let day = jan1.getDay();

    // Convert Sunday (0) to 7 for easier Monday calculations
    if (day === 0) day = 7;

    // Find the Monday of week 1
    let mondayWeek1 = new Date(jan1);

    // If Monday is in the previous year, return Jan 1st for week 1
    if (day > 1) {
        mondayWeek1.setDate(jan1.getDate() - (day - 1));

    }

    // Calculate Monday of the requested week
    const targetDate = new Date(mondayWeek1);
    targetDate.setDate(mondayWeek1.getDate() + (week - 1) * 7);

    // If Week 1 is requested and falls in the previous year, override to Jan 1st
    if (week === 1 && targetDate.getFullYear() < year) {
        targetDate.setFullYear(year, 0, 1);
    }

    // Format date as dd-mm-yyyy
    const dd = String(targetDate.getDate()).padStart(2, "0");
    const mm = String(targetDate.getMonth() + 1).padStart(2, "0");
    const yyyy = targetDate.getFullYear();

    return `${dd}-${mm}-${yyyy}`;
}

console.log(firstDayWeek(1, 1000))