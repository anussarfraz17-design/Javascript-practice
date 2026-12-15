for(let i=1; i<=10; i++){
    console.log(i)
}

for(let i=20; i>=1; i--){
    console.log(i)
}

for(let i=1; i<=30; i++){
    if(i%2===0){
        console.log(i)
    }
}
let num = 5;
let total = "";
for(let i=1; i<=10; i++){
    let result = `${num} * ${i} = ${num*i}`
    total = total + result + "\n"
} 
  console.log(total)

let sum = 0;
for(let i=1; i<=20; i++){
    sum = sum + i;
}
    console.log(sum)

let count = ""
for(let i=1; i<=50; i++){
    if(i%4===0){
        count++
    }
}
console.log(count)

let fact = 1;
for(let i=6; i>=1; i--){
    fact = fact*i;
}
console.log(fact)

for(let i=1; i<=20; i++){
    if(i%5===0){
        console.log("five!")
    } else{
        console.log(i)
    }
}

let isPrime =""
for(let num=2; num<=50; num++){
    isPrime = true
    for(let i=2; i<num; i++){
        if(num%2===0){
            isPrime = false;
            break;
        }
    }
    if(isPrime){
        console.log(num)
    }
}


for(let row=5; row>=1; row--){
    let line = "";
    for(let col=1; col<=row; col++){
        line = line + "*"
    }
    console.log(line)
}
