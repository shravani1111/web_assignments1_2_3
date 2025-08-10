// #for loop
const a =["25","45","34","44","47"]
// for(let i = 0; i < 5; i++){
//     console.log("a[" + i + "]="+a[i]);
// }
//do while
// let i=0
// do{
//     console.log("a[" + i +"]="+a[i]);
//     i++;
// }while(i<5);

// while
let i =0
// while(i<6){
//     if(i==4) continue;
//     console.log("a[" + i +"]="+i*2);
//     // if(i==4) continue;
//     i++;
// }

// for(let i = 0; i<5; i++){
//     if(i==4) continue;
//     console.log("a[" + i +"]="+i*2);
// }

// const b ={
//         name:"shravani",
//         age:30,
//         city:"new york",
//         address:{
//             street:"main street",
//             zip:"100001"
//         }
// }
// for(let key in c){
//     if(typeof c[key] === "object"){
//         for(let subKey in c[key]){
//             console.log(key+"."+subKey+ "="+c[key][subKey]);
//         }
//     }
//     // else{}
//     console.log(key+"="+c[key]);
// }
// console.log("c.address.street =" + c.address.street);

// for of
// const arr =[3,5,7];
// arr.foo="hello";

// for (count i in arr) {
//     console.log(i)
// }

// function myFunc(theObject) {
//   theObject.make = "Toyota";
// }

// const myCar = {
//   make: "Honda",
//   model: "Accord",
//   year: 1998,
// };

// console.log(myCar.make); // "Honda"
// myFunc(myCar);
// console.log(myCar.make); // "Toyota"

// function myFunc(theObject) {
//   return "Toyota";
// }

// const myCar = {
//   make: "Honda",
//   model: "Accord",
//   year: 1998,
// };

// console.log(myCar.make); // "Honda"
// myCar.make=myFunc(myCar);
// console.log(myCar.make); // "Toyota"

// function addSquares(a, b) {
//   function square() {
//     return a*a + b*b;
//   }
// //   return square() + square();
// }

// console.log(addSquares(2,3))

const square = function newSquare(number) {
  return number * number;
};

console.log(square(4)); // 16
