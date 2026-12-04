
// // inference
// let a
// a = 5
// // annotation
// let b: number

// ************* array **************
// let item: string[] | number[]

// item = ["apple", "two"]
// item = [1, 2, 3]
// // not correct
// item= ["apple",1,2]

// for this  ["apple",1,2]

// let item1: Array<string | number>
// item1 = ["apple", 1, 2]

// tuple
// let location: [number, number] = [23.2599, 77.4126];
// let user: [string, number] = ["Birbal", 21]


// let c: string[][] = [["apple", "two"], ["apple", "two"]]
// let item: readonly string[] = ["apple"]


// **************************** object ***********************************

// let user: {
//     name: string,
//     readonly email?: string,
//     age: number
// }

// user = {
//     name: "Birbal",
//     email: "birbalkr@gmail.com",
//     age: 24
// }
// // Optional properties: ?
// user = {
//     name: "Birbal",
//     age: 20
// }

// Readonly properties
//  Error: Cannot assign to 'email' because it is a read-only property
// user.email = "aditya@gmail.com"


// Type aliases

// type User = {
//     readonly _id: string,
//     name: string,
//     email: string,
//     age: number
// }

// let user: User

// user = {
//     _id: "123",
//     name: "birbal",
//     email: "birbal@gmail.com",
//     age: 30
// }

// Functions

// type User = {
//     _id: string,
//     name: string,
//     email: string,
//     age: number
// }


// // user is taken input and string is return type 
// function greet(user: User): string {
//     return `Hello ${user.name}!`
// }

// // function not return any things void
// function greet1(user: User): void {
//     console.log(`Hello ${user.name}!`)
// }



// function Optional parameter 
// function greetUser(name: string, age?: number): void {
//     console.log(`Hello, ${name}!`);

//     if (age !== undefined) {
//         if (age > 18) {
//             console.log(`you are an adult.`);
//         }
//         else {
//             console.log(`you are not an adult.`);
//         }
//     }
// }

// greetUser("birbal", 23)

// function default parameter 
// function greetUserWithDefault(name: string, age: number = 18): void {
//     console.log(`Hello ${name}!, your age is ${age}`);
// }

// greetUserWithDefault("birbal",22)



// Rest parameters

// function sumAll(...numbers: number[]) {
//     return numbers.reduce((acc, curr) => acc + curr, 0)
// }


// console.log(sumAll(2,3,4,5));

// ***************** Union & literal types ********************


// union
type Passcode = string | number

// any one value string y number 
let passcode: Passcode
passcode = "mypasscode"
passcode = 12455


// Union of literal types


// any one value. it's allow only four value define in HttpMethod
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE"
let method: HttpMethod
method = "GET"
method = "POST"
method = "DELETE"
method = "PUT"


