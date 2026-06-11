//Variables are named containers for storing data/value
//Keywords for declaring a variable are var, let and const. 
// variables declared with let cannot be re-declared but can be re-assigned 
// variables declared with const cannot be re-declared or re-assigned 

let userName; //variable declaration 
userName = `Osora`; //variable assignment/initialization

let phoneNumber = 8100298300;

phoneNumber = 8036543301;

const birthYear = 1967;


let age = null;
let isSingle = true;
let cohortStephano = ["Chidubem", "Ifesinachi", "Ernest", 2026, [1, 2]];

cohortStephano.pop();
cohortStephano.push("Miracle");
cohortStephano.shift();
cohortStephano.unshift("Lovet");


let userDetails = {
    fullName: "Osora Ezewi",
    userName: "Osora",
    email: "oezewi@gmail.com"
}

userDetails.password = "23243434";
delete userDetails.userName;

console.log(userDetails.fullName)
console.log(userDetails)
console.log(cohortStephano);

//typeof is used to check/return the data type of a value or variable
//.lenght is used to return the number of characters in a string or the number of items in an array

// Variable naming conventions
//1. they have to be meaningfull and reflect the data that's conatined inside
//2. can container letters a-z and digits 0-9 and symbols underscore(_) and dollar sign ($) but can never start with a number.
//3. cannot be a reserved keyword (words that are already been used by js)
//4. use camelCase notation (first words should be written in lowercase while and subsiquent words starts with uppercase)

//Data types
//1. String is a sequence of characters written in quotes (', ", `), text
//2. Number:  digit 0-9 including decimal
//3. Boolean: represents true or false value
//4. Undefined: is an un-initialized/un-assigned variable. (variable without value)
//5. Null: intentional absence of meanifull data
//6. Array is used to collect a list of items(multiple values) seperated by coma. It is written in square brackets and can be manipulated using [] or array methods(higher order functions). Array item are zero index based.
//7. Object is used to store multiple related variables in key-values pairs. It is written in curly braces and can be manipulated using dot notation.


//expression 
//Operators:
//Arithematic/Maths operators: +, -, *, /, % (modulus/remainder), ** (exponentiation)
//Assignment operators: =, +=, -=, *=, /=, %=, **=
//Equality operators: ==, ===, !=, !==
//Comparison operators: >, <, >=, <=
//Logical operators: && (and), || (or), ! (not)
//Ternary operator ?
// expression/vlaue ?  "value_if_true" : "value_if_false"

//Note: Loose equality return true if the operands are equal, while strict equality only returns true if the operands are equal and are of the same data-type.

// operator precedence

let x = 11;
let y = 11;
let z = '5';

let sum = y ** 5;

// y += x;
// console.log(y == x);
// console.log(y === x);
// console.log(y !== x);
// console.log(y > x);
console.log(true && true && true && false);
console.log(false || true || false || false);

// console.log(true ? "Passed" : "Failed");
// console.log(2 > 1 ? "Passed" : "Failed");

let collateral = false;
let job = true;
// console.log(collateral && job ? "Loan Approved" : "Loan Denied");

let engScore = 80;
let mathsScore = 75;

console.log(engScore >= 80 || mathsScore >= 80 ? "Passed" : "Failed")


// if (expression/value) {
// console.log(value_if_true)
// }

let rice = true;
let food = "beans";

// if (rice) {
//     console.log("Bring")
// } else {
//     console.log("Bring swallow")
// }

if (food === "rice") {
    console.log("Bring rice")
} else if (food === "swallow") {
    console.log("Bring swallow")
} else {
    console.log("Bye")
}

let time = 21;

if (time > 1 && time <= 12) {
    console.log("Morning")
} else if (time > 12 && time <= 18) {
    console.log("Afternoon")
} else {
    console.log("Evening")
}

let manu = 2;
let chelsea = 3;

// if (manu > chelsea) {
//     console.log("Manu win")
// } else if (chelsea > manu) {
//     console.log("Chelsea win")
// } else {
//     console.log("Draw")
// }


// switch (expression/value) {
// case value1:
//code to be executed if expression/value === value1
// break;
// case value2:
//code to be executed if expression/value === value2
// break;
// default:
//code to be executed if expression/value doesn't match any case
// }


let suspect = "assult";

switch (suspect) {
    case "theif":
        console.log("5years")
        break;
    case "assult":
        console.log("3years")
        break;
    case "buglary":
        console.log("2years")
        break;
    default:
        console.log("Go home")
}



// switch (manu > chelsea) {
//     case true:
//         console.log("manu win");
//         break;
//     case false:
//         console.log("chelasea win");
// }

// Functtion delclaration
// function nameOfFunction(parameters) {
// code to be executed
// }

// function call or invocation
// nameOfFunction(argument);



// function greetUser(personName, person2) {
//     console.log("Hello " + personName + " & " + person2)
// }

// const greetUser = (personName, person2) => console.log("Hello " + personName + " & " + person2)
const greetUser = (personName, person2) => console.log(`Hello ${personName} & ${person2}`)



greetUser("John", "Jessica");
greetUser("James");
greetUser("Jane");

function multiples(num1, num2) {
    return num1 * num2
}

console.log(multiples(10, 5))

let myFullName = "Ezewi Osorachukwu";
let dob = 1939;

console.log(`My name is ${myFullName} I am ${2026 - dob} years old`)

// console.log('My name is' + ' ' + myFullName + ' I am ' + (2026 - dob) + ' years old')

// for (itration variable; condition; increment/decrement) {
//    code to be executed/repeated
// }



// for (let i = 1; i < 11; i++) {
//     console.log(`2 X ${i} = ${2 * i}`)
// }

let numbers = [20, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function myLoop(num) {
    console.log(num + 2)
    
}
// numbers.forEach((num)=> {
//     console.log(num + 2)

// })








