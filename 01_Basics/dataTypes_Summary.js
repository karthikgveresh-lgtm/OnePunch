// Primitive

// 7 types: string, boolean, number, null, undefined, symbol, bigint

// Reference (non primitive)

// Array, Function, Objects

// js is a Dynamically Typed language

//Arrays:

let superHerose = ["ironMan", "batMan", "Thor"]

// Objects: 

let myObj = {

    name: "Karthik v",
    age : 22
}

// function 

function myApp(){

}

console.log(typeof myObj );


// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++// 

// Stack(Primitive - gives you a memory when the variable is declaredit the value is changed in stack it does not affect the original value) it gives copy
// 
//
// , Heap(Non-Primitive -  gives you a memory when the variable is declaredit the value is changed in heap it does affect the original value) it gives refference address


let myYoutubeName = "KarthikVlogs"

let anotherName = myYoutubeName
anotherName = "Karthikyvlogs"

console.log(myYoutubeName);

console.log(anotherName);


let userOne = {

    email : "karthikgveresh2gmail.com",
    upid : "user@krnb"

}

let userTwo = userOne

userTwo.email = "Karthikyashodha424@gmail.com"

console.log(userOne.email);
console.log(userTwo.email);

