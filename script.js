function createScorce(){
    let Scorce = 0;
    return function(){
        Scorce += 10;
        console.log("Score: " + Scorce)
    }
}
let player1 = createScorce();
let player2 = createScorce();

console.log(player1())
console.log(player1())
console.log(player2())

function makeGreeting(greeting){
    return function(name){
        console.log(`${greeting} ${name}`)
    }
}
 let greeting = makeGreeting("salam");
 greeting("Anas")
 greeting("Zain")


function createLogin(maxTries){
     let attempts = 0;
     return function(password){
        if(attempts>=maxTries){
            console.log("Account locked");
            return;
        }
        attempts++;

        if(password==="1234"){
            console.log("Login successfully")
        } else {
            console.log("wrong password")
        }
     }
}

let login = createLogin(3);
     login("1111");
     login("1248");
     login("1234");

