{
    // object describing a person
    const person = {   
    name: "Rick",
    age: 77,
    country: "US",
    };

    // new variable with a copy of object person 
    // whose properties do not change when original object are changed
    const clone1 = {...person};

    const clone2 = {...person};

    //new variable that references original person object
    // whose properties change when original object is modified
    const samePerson = person;

    // modify original person.age  object
    person.age = person.age + 1;

    //modify original person.country object
    person.country = "FR";
}