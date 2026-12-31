//  Dates

let myDate = new Date();
// console.log(myDate);
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleDateString());
// console.log(typeof myDate);

let dayDate = new Date(2027, 10, 1)
// let dayDate = new Date(2027, 10, 1, 5, 3)
// let dayDate = new Date("2026-05-01")
// let dayDate = new Date(2027, 10, 1)

console.log(dayDate.toDateString());

let timeStamp = Date.now();
console.log(timeStamp);
console.log(dayDate.getTime());

let newDay = new Date()
console.log(newDay.getDay());
console.log(newDay.getMonth());

