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