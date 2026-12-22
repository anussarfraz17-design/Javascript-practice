const colors = ["red", "green", "blue"];
colors.forEach(function(color){
   console.log(color)
})

const friends = ["Ali", "Sara", "Bilal"];
friends.forEach(function(name){
    console.log(`${name} is invited to the party 🎉`)
})

const runners = ["Ahmed", "Zara", "Usman"];
runners.forEach(function(name,index){
    console.log(`Position ${index+1}: ${name}`)
})

const kgs = [1, 2.5, 5]; 
kgs.forEach(function(kg){
   const grams = kg * 1000 
   console.log(`${kg}kg = ${grams}g`)
})

const runs = [45, 12, 78, 30, 5]; 
let totalRuns = 0;
runs.forEach(function(r){
    totalRuns = totalRuns + r;
});
 console.log(`Total Runs : ${totalRuns}`)

const temps = [18, 32, 41, 25, 9];
temps.forEach(function(temp){
   if(temp>35){
        console.log(temp + "°C → Very hot 🔥");
   } else if(temp<15){
      console.log(temp + "°C → Cold ❄️");
   } else {
      console.log(temp + "°C → Pleasant 🌤️");
   }
});

const attendance = ["P", "A", "P", "P", "A", "P"];
let count = 0;
attendance.forEach(function(present){
  if(present==="P"){
    count++
  } 
});
  console.log(`Present :${count} out of ${attendance.length} days`)

const word = "Islamabad";
let vowels = 0;
  word.split("").forEach((letter)=>{
     if("aeiou".includes(letter)){
      vowels++
     }
  })
  console.log(`vowels: ${vowels}`)