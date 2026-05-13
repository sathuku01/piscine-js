function firstDayWeek(week, year) {
    const targetYear = parseInt(year, 10);

    // Create Jan 1st using setFullYear to prevent 2-digit mapping bugs (0001/0091)
    const jan1 = new Date();
    jan1.setFullYear(targetYear, 0, 1);
    jan1.setHours(0, 0, 0, 0);

    // Determine Day of Week (1 = Mon, ..., 7 = Sun)
    let dayOfWeek = jan1.getDay();
    if (dayOfWeek === 0) dayOfWeek = 7;

    // Find the exact true calendar Monday of Week 1
    const trueMondayWeek1 = new Date(jan1);
    if (dayOfWeek > 1) {
        trueMondayWeek1.setDate(jan1.getDate() - (dayOfWeek - 1));
    }

    // Calculate target week based on standard calendar offset
    const targetDate = new Date(trueMondayWeek1);
    targetDate.setDate(trueMondayWeek1.getDate() + (week - 1) * 7);


    if (trueMondayWeek1.getFullYear() < targetYear) {
        // Calculate the maximum number of offset days Jan 1 swallowed from the previous year
        const swallowedDays = dayOfWeek - 1;
        const targetDaysOffset = (week - 1) * 7;

        // If the jumping offset hasn't broken past the swallowed days yet, clamp to Jan 1 base
        if (targetDaysOffset < swallowedDays) {
            targetDate.setFullYear(targetYear, 0, 1 + targetDaysOffset);
        } else {
            // Recalculate cleanly from Jan 1 onwards subtracting the swallowed days
            targetDate.setFullYear(targetYear, 0, 1 + (targetDaysOffset - swallowedDays));
        }
    }

    // Format layout securely as dd-mm-yyyy
    const dd = String(targetDate.getDate()).padStart(2, "0");
    const mm = String(targetDate.getMonth() + 1).padStart(2, "0");
    
    // Maintain 4-digit padded layout for historic years (e.g. "0001")
    const yyyy = String(targetDate.getFullYear()).padStart(4, "0");

    return `${dd}-${mm}-${yyyy}`;
}
