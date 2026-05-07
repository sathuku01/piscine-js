const repeat = (string, number) => 
    number > 1 
    ? string  + " " + repeat(string , number - 1)
    : string

    const mood = "happy";

    // console.log(`I feel ${repeat(mood, 4)}`);