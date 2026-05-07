const repeat = (string, number) => 
    number > 1 
    ? string  + repeat(string , number - 1)
    : string

    const mood = "a";

    // console.log(`I feel ${repeat(mood, 3)}`);