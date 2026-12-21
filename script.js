const colors = ["red", "blue"];
colors.push("white");

const color = ["red", "white", "green", "blue"];
color.pop();

const nums = [1,2,3];


function calculator (operation){
  if(operation==="add"){
     return function(a,b){
      return a+b;
    };
  } else if(operation==="sub"){
    return function(a,b){
      return a-b;
    };
  } else if(operation==="multiply"){
    return function (a,b){
      return a*b;
    };
  } else if(operation==="division"){
    return function (a,b){
      return a/b;
    }
  }
}
 let addition = calculator("add");
 let sub = calculator("sub");
 let multiply = calculator("multiply");
 let division = calculator("division")

 console.log(addition(2,2))
 console.log(sub(3,2))
 console.log(multiply(3,2));
 console.log(division(10,5));

const students = ["Ali", "Zain", "Ahmad", "Anas"];
students.forEach((name,index)=>{
  console.log(`${index + 1}.${name}`)
})

const prices = [500, 1200, 300, 800]; 
let total = 0;
prices.forEach((price)=>{
  total += price;
})
console.log(`${total} price`)

const marks = [45, 78, 90, 33, 60];
marks.forEach((mark)=>{
  if(mark>=60){
  console.log(`${mark}: pass`)
} 
  console.log(`${mark}: fail`)
})

const items = ["pen", "phone", "book", "phone", "bag"];
let Total = 0;
items.forEach((item)=>{
    if(item==="pen"){
      total++;
      console.log(`total item: ${Total} ${item}`)
    }
})

const Nums = [1, 2, 3, 4];
const double = [];
Nums.forEach((n)=>{
  double.push(n*2)
})
console.log(double);

const Colors = ["red", "green", "blue"];
Colors.forEach((color)=>{
  console.log(color);
})

const number = [2, 4, 6];
number.forEach((n)=>{
  console.log(n*10)
})

const names = ["Ali", "Sara"];
names.forEach((name)=>{
    console.log(`Hello,${name}`)
})

const factorial = 5;
let num = 1;
for(let i=factorial; i>=1; i--){
  num = num*i
}
console.log(num)

