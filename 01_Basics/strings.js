const name = "karthiK";
const repoCount = 50;

// console.log(name + repoCount + "value");

// console.log(`My Name is ${name} and my repo Count is ${repoCount}`);


const myName = new String("Karthikv")

console.log(myName[0]);
console.log(myName.__proto__);

console.log(myName.length);
console.log(myName.toUpperCase());

console.log(myName.charAt(2));
console.log(myName.indexOf('r'));

const newName = myName.substring(0,5)
console.log(newName);

const anotherName = myName.slice(-7, 4)
console.log(anotherName);

const newStringOne = "    Karthik    "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://karthikgveresh.com/karthik%20veresh"
console.log(url.replace('%20', '-'));

