"use strict";

const nutritionDB = {
  tomato:  { calories: 18,  protein: 0.9,   carbs: 3.9,   sugar: 2.6, fiber: 1.2, fat: 0.2   },
  vinegar: { calories: 20,  protein: 0.04,  carbs: 0.6,   sugar: 0.4, fiber: 0,   fat: 0     },
  oil:     { calories: 48,  protein: 0,     carbs: 0,     sugar: 123, fiber: 0,   fat: 151   },
  onion:   { calories: 0,   protein: 1,     carbs: 9,     sugar: 0,   fiber: 0,   fat: 0     },
  garlic:  { calories: 149, protein: 6.4,   carbs: 33,    sugar: 1,   fiber: 2.1, fat: 0.5   },
  paprika: { calories: 282, protein: 14.14, carbs: 53.99, sugar: 1,   fiber: 0,   fat: 12.89 },
  sugar:   { calories: 387, protein: 0,     carbs: 100,   sugar: 100, fiber: 0,   fat: 0     },
  orange:  { calories: 49,  protein: 0.9,   carbs: 13,    sugar: 9,   fiber: 0.2, fat: 0.1   },
}

function filterEntries(nutrients, f) {
    const newObj = new Object
    for (const entry of Object.entries(nutrients)) {
        if (f(entry)) newObj[entry[0]] = entry[1] 
    }
    return newObj
}

function mapEntries(nutrients, f) {
    const newObj = new Object
    for (const entry of Object.entries(nutrients)) {
        newObj[f(entry)[0]] = f(entry)[1] 
    }
    return newObj
}

function reduceEntries(nutrients, f, acc = undefined) {
    let reduced = acc
    for (const entry of Object.entries(nutrients)) {
        reduced = f(reduced, entry, acc)
    }
    return reduced
}

function totalCalories(cart) {
    return reduceEntries(cart, (acc, cur) => acc + (cur[1] * nutritionDB[cur[0]]["calories"] * 0.01) , 0)
}

function lowCarbs(cart) {
    return filterEntries(cart, (item) => {
        return nutritionDB[item[0]]["carbs"] * (item[1] / 100) < 50
    })
}

function cartTotal(cart) {
    return mapEntries(cart, (item) => {
        const newObj2 = new Object
        for (const [key, value] of Object.entries(nutritionDB[item[0]])) {
            newObj2[key] = Number.parseInt(value * item[1] * 100) / 10000
        }
        return [item[0], newObj2]
    })
}