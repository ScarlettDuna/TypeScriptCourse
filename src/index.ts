console.log(Math.floor(11.3))

let myVariable : any = 42;
myVariable = "Hello, TypeScript";
console.log(myVariable)

// Type anotation with object
// Option 1
let personExOne: {
    name: string;
    age: number;
    jobTitle?: string;
    address: {
        street: string;
        city: string;
    }
} = {
    name : "Alice",
    age: 30,
    jobTitle: 'Engineer',
    address: {
        street: "123 Main St",
        city: "Wonderland"
    }
}
// Option 2
let personExTwo: {
    name: string;
    age: number;
    jobTitle?: string;
    address: {
        street: string;
        city: string;
    }
} 
personExTwo = {
    name : "Alice",
    age: 30,
    jobTitle: 'Engineer',
    address: {
        street: "123 Main St",
        city: "Wonderland"
    }
}

// Function with a rest parameter and type annotations
function addAll(...nums: number[]): number { // Sin espacio aquí
    let result = 0;
    for (const num of nums) {
        result += num;
    }
    return result;
}
const addWithArrow = (num1: number, num2:number): number => num1 + num2;
console.log(addWithArrow(3, 5))

// Union types
let myVar: string | number;
myVar = "Hello";

let direction: 'left' | 'right' | 'up' | 'down';

function setColot(color: 'red' | 'green' | 'blue'){
    // ...
}
// type aliases
type MyString = string;
let myName: MyString = 'Glitcher';
type MyStringOrNumber = string | number;
let myValue: MyStringOrNumber = 10;

type Employee = {
    name: string;
    age: number;
    email?: string;
}

const Alice: Employee = {
    name: 'Alice',
    age: 30,
    email: 'alice@example.com',
}

// Intersection types
let arrayOne: number[] = [1,3,5]
let arrayTwo: string[] = ['A', 'B', 'C']
let arrayThree: (string|number)[] = ['A', 2, 'C', 4]

// Defining a tuple type
let article: readonly [number, string, boolean] = [21, 'Title one', true];

const [id, title, published] = article;
console.log(id)
console.log(title)
console.log(published)

// Enums
enum Days {
    Sunday, 
    Monday,
    Tuesday,
    Wednesday,
    Thursday,
    Friday,
    Saturday,
}
const today: Days = Days.Wednesday;
console.log(`Today is ${Days[today]}`)

// Interface
// Defining the shape of object, enforcing consistency
interface PersonEx1 {
    name: string;
    age: number;
}

const John: PersonEx1 = {
    name: 'John',
    age: 40
}

// Define an interface 'Person' with a method 'greet'
interface PersonEx2 {
    name: string;
    age: number;
    greet(message: string): void;
}
const Sarah: PersonEx2 = {
    name: 'Sarah',
    age: 30,
    greet(message) {
        console.log(`${this.name} says: ${message}`)
    },
}
Sarah.greet('Hola typescript');

// Reopen interface
// Homepage Interface Declaration
interface Settings {
    readonly theme: boolean;
    font: string;
}
// Articles page Interface Reopening
interface Settings {
    sidebar: boolean;
}
// Contact Page Interface Reopening
interface Settings {
    external: boolean;
}
// Create an object 'userSettings' that adheres to the merged 'Settings' interface
let userSettings: Settings = {
    theme: true,
    font: 'Open Sans',
    sidebar: false,
    external: true,
}

