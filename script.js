function makeTea(Sugar="normal"){
     console.log(`Tea with sugar ${Sugar}`)
}
makeTea();
makeTea("no")

  function greet(name= "Dost"){
    console.log(`Salam, ${name}`)
  }
  greet();
  greet("Anas")

  function showCity(city="Lahore"){
    console.log(`I live in ${city}`)
  }
  showCity();

function square(num=2){
    return num*num
}
console.log(square());
console.log(square(10));

function orderPizza(size="Medium" , topping="cheese"){
    console.log(`your ${size} size Pizza with ${topping} is ready`)
} 
 orderPizza();
 orderPizza("Large", "Alopinos")

let multiply = (a,b=1)=> a*b
console.log(multiply(7,5))

function addTex(price,tex=5){
     const texAmount = (price*tex)/100;
     const total = price + texAmount
     console.log(total)
}
addTex(1000);
addTex(1000,50)

function number(...name){
    console.log(name)
}
number(`Anas , Zain , Usman`);
number(`Bat , Ball , Cricket`)

function Name(...name){
   for(let i=0; i< name.length; i++){
    console.log(name[i])
   }
}
Name(`Zohaib , Usman , Faraz`)

function firstAndlast(...value){
    const first = value[0];
    const last = value[value.length-1]
    console.log(`First: ${first}  Last: ${last}`)
}
firstAndlast(10,20,30,50)