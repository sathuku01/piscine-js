const repeat = (string, number) => 
    number > 1 
    ? string  + repeat(string , number - 1)
    : ""

    