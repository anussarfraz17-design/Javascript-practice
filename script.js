let height = 130;
if(height>=140){
    console.log("you can ride")
} else {
    console.log("too short to ride")
}

let num = 34;
if(num%5===0){
    console.log(`${num} is multiple of 5`)
} else {
    console.log(`${num} is not multiple of 5`)
}

let a = 12;
let b = 10;
if(a>b){
    console.log(`${a} is bigger`)
} else {
    console.log(`${b} is bigger`)
}

let total = 500;
let obtained = 380;
const percent = (obtained/total)*100;
if(percent>=60){
  console.log(`you passed ${percent}%`)
} else {
    console.log(`you failed ${percent}%`)
}

let stock = 0;
if(stock>0){
    console.log("In stock")
} else {
    console.log("Stock is finish")
}

 const day = "monday";
 if(day==="saturday" || day==="sunday"){
    console.log("weekend days")
 } else {
    console.log("not weekend days")
 }

 const age = 75;
 if(age>=18 && age<=60){
    console.log("Eligible for job")
 } else {
    console.log("Not eligible for job")
 }
  const username = "Anas123";
  const password = 1345;
  if(username==="Anas123" && password===12345){
    console.log("Valid user")
  } else {
    console.log("Invalid user")
  }

  const balance = 2000;
  let withdraw = 3000;
  let res = (balance-withdraw);
  if(balance>=withdraw){
    console.log(`Withdraw. Remaining: ${res}Rs`)
  } else {
    console.log("Inficiant balance")
  }
  