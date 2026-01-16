"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log(Math.floor(11.3));
let myVariable = 42;
myVariable = "Hello, TypeScript";
console.log(myVariable);
// Type anotation with object
// Option 1
let personExOne = {
    name: "Alice",
    age: 30,
    jobTitle: 'Engineer',
    address: {
        street: "123 Main St",
        city: "Wonderland"
    }
};
// Option 2
let personExTwo;
personExTwo = {
    name: "Alice",
    age: 30,
    jobTitle: 'Engineer',
    address: {
        street: "123 Main St",
        city: "Wonderland"
    }
};
// Function with a rest parameter and type annotations
function addAll(...nums) {
    let result = 0;
    for (const num of nums) {
        result += num;
    }
    return result;
}
const addWithArrow = (num1, num2) => num1 + num2;
console.log(addWithArrow(3, 5));
// Union types
let myVar;
myVar = "Hello";
let direction;
function setColot(color) {
    // ...
}
let myName = 'Glitcher';
let myValue = 10;
const Alice = {
    name: 'Alice',
    age: 30,
    email: 'alice@example.com',
};
// Intersection types
let arrayOne = [1, 3, 5];
let arrayTwo = ['A', 'B', 'C'];
let arrayThree = ['A', 2, 'C', 4];
// Defining a tuple type
let article = [21, 'Title one', true];
const [id, title, published] = article;
console.log(id);
console.log(title);
console.log(published);
// Enums
var Days;
(function (Days) {
    Days[Days["Sunday"] = 0] = "Sunday";
    Days[Days["Monday"] = 1] = "Monday";
    Days[Days["Tuesday"] = 2] = "Tuesday";
    Days[Days["Wednesday"] = 3] = "Wednesday";
    Days[Days["Thursday"] = 4] = "Thursday";
    Days[Days["Friday"] = 5] = "Friday";
    Days[Days["Saturday"] = 6] = "Saturday";
})(Days || (Days = {}));
const today = Days.Wednesday;
console.log(`Today is ${Days[today]}`);
//# sourceMappingURL=index.js.map