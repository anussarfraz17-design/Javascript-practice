function getDiscount(discount){
    return function(price){
     return price - price*(discount/100)
    }
} 
 let price = getDiscount(20)
console.log(price(1000))

function inner(){
    const message = "Wellcome to outer";
    function outer(){
      console.log(message)
    }
    return outer;
}
const myFnc = inner();
myFnc();

function getScore(){
    let score = 0;
    return function(){
        score += 10;
        console.log("Score: " + score)
    }
}
const addPoint = getScore(10)
addPoint();
addPoint();