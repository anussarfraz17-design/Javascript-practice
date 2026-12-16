function sayHello(){
    console.log("hello")
}
sayHello();

function greet(name){
    console.log("hello " + name)
}
greet("Anas")
greet("Zain")

function sum(a,b){
    return a+b;
}
 const result = sum(5,8);
 console.log(result)

function sub(a,b){
    return a-b;
}
const total = sub(4,8);
console.log(total)

let multiply = function(a,b,c){
    return a*b*c;
}
  console.log (multiply(5,4,8));
  console.log (multiply(5,5,8));
  console.log (multiply(5,4,12));

let square1 = (a)=> a*a
console.log (square1(8));

let num = (a,b,c,d)=>{
    console.log(a+b+c+d);
}
num(2,5,8,6);

let fun = (n)=>{
     return n*2
}
console.log(fun(8))

function sayWelcome(){
    console.log("Welcome to javascript")
}
sayWelcome();

function myName(){
    console.log("Anas");
}
myName();
myName();
myName();

function showDate(){
    console.log("Today weather is good")
}
 showDate();

function hi(name){
     console.log("Salam, " + name)
}
    hi("Anas");

function Double(num){
    console.log(num*num);
}
Double(6)

function showAge(age){
     console.log(`I am ${age} years old`)
}
showAge(23);

function add(a,b){
    return a+b;
} 
console.log(add(7,6))

function fullName(first,last){
    console.log(`${first} ${last}`)
}
fullName("Anas","Sarfraz")

function areaofRec(length,width){
    const area = length*width;
     console.log(`Area of Rectangle: ${area}`)
}
areaofRec(10,5);
areaofRec(8,5);

function multiply(a,b){
   return a*b;
} 
   const ans = multiply(4,5);
   console.log(ans)

function getSquare(b){
    return b*b;
}
  const square = getSquare(9);
  console.log(square)

function rupeetoPaisa(rupees){
      return rupees*100;
}
  const totalPaisa = rupeetoPaisa(5);
  console.log(totalPaisa)

let getHalf = function(n){
    return n/2;
} 
  console.log(Math.floor(getHalf(29)))

let celsiustoF = function(c){
    return c*9/5+32;
}
console.log(celsiustoF(35))

let sq = (t)=> t*t
console.log(sq(5)) 

const saybye = ()=>{
    console.log("Allah Hafiz")
}
saybye();