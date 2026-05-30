// 1-masala: musbat sonlarni kvadratga oshir
let mixedNumbers = [-2, 3, -1, 4];
function task1() {
  return mixedNumbers.filter(x => x > 0).map(x => x * x);
}
console.log(task1()); // [9, 16]

// 2-masala: uzunligi 5 dan kichik so'zlar
let frameworkNames = "react vue javascript css";
function task2() {
  return frameworkNames.split(' ').filter(w => w.length < 5);
}
console.log(task2()); // ["vue", "css"]

// 3-masala: eng katta son
let scoreList = [12, 45, 7, 89, 23];
function task3() {
  return Math.max(...scoreList);
}
console.log(task3()); // 89

// 4-masala: birinchi harf katta
let jobTitle = "frontend developer";
function task4() {
  return jobTitle.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}
console.log(task4()); // "Frontend Developer"

// 5-masala: birlashtir + juft sonlar
let oddGroup = [1, 2, 5];
let evenGroup = [6, 7, 8];
function task5() {
  return [...oddGroup, ...evenGroup].filter(x => x % 2 === 0);
}
console.log(task5()); // [2, 6, 8]

// 6-masala: teskari string
let languageName = "javascript";
function task6() {
  return languageName.split('').reverse().join('');
}
console.log(task6()); // "tpircsavaj"

// 7-masala: 2 ga bo'lish
let priceList = [10, 20, 30];
function task7() {
  return priceList.map(x => x / 2);
}
console.log(task7()); // [5, 10, 15]

// 8-masala: yoshi 18+ ismlar
let userList = [{name:"Ali", age:17}, {name:"Vali", age:22}, {name:"Sami", age:19}];
function task8() {
  return userList.filter(p => p.age > 18).map(p => p.name);
}
console.log(task8()); // ["Vali", "Sami"]

// 9-masala: bo'sh joylarni o'chir
let sentenceWithSpaces = "hello world js";
function task9() {
  return sentenceWithSpaces.replaceAll(' ', '');
}
console.log(task9()); // "helloworldjs"

// 10-masala: 5 ga karrali, o'sish tartibida
let randomNumbers = [15, 3, 20, 7, 10];
function task10() {
  return randomNumbers.filter(x => x % 5 === 0).sort((a, b) => a - b);
}
console.log(task10()); // [10, 15, 20]