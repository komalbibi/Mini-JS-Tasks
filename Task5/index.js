//valid (starts with a letter, no special characters except _ and $ allowed).
let firstName
//valid (can start with underscore _).
let _age
// valid (can start with $)
let $salary
// invalid because variable names cannot start with a number.
let 2ndPlace
// invalid because - (hyphen) is treated as a minus operator, not allowed in identifiers.
let user-name
//invalid because var is a reserved keyword in JavaScript.
let var
// valid (letters followed by numbers is allowed).
let fullName123 = 
// valid (underscore is allowed anywhere).
let address_line
//valid (not a reserved keyword; adding extra text makes it fine, camel case).
let trueValue
// valid (contains $ in the middle, which is allowed).
let Total$Amount