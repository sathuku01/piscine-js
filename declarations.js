// declarations.js

// Escape string with backtick, backslash, forward slash, double quote, and single quote
const escapeStr = '` \\ / " \'';

// Array containing 4 and '2'
const arr = Object.freeze([4, '2']);

// Object with string, number, boolean, and undefined properties
const obj = Object.freeze({
  str: 'Hello World',
  num: 42,
  bool: true,
  undef: undefined
});

// Nested object with an array and an object
const nested = Object.freeze({
  arr: Object.freeze([4, undefined, '2']),
  obj: Object.freeze({
    str: 'Nested String',
    num: 8,
    bool: false
  })
});
