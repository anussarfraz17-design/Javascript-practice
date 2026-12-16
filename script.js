let isEven = (n) =>{
    if(n%2===0){
        console.log("Number is Even")
    } else {
        console.log("Number is odd")
    }
}
isEven(30)

let checkAge = (age)=>{
    if(age>=18){
        console.log("Adult")
    } else {
        console.log("Minor")
    }
}
checkAge(15)

let bigger = (a,b)=>{
    if(a>b && b>a){
        console.log(`${a} is bigger then ${b}`)
    } else {
        console.log(`${b} is bigger then ${a}`)
    }
} 
  bigger(18,17)

