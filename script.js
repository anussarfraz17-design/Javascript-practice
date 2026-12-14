let day = 5;
switch(day){
    case 1:
        console.log("monday")
        break;
        case 2:
            console.log("tuesday")
            break;
            case 3:
                console.log("wednesday")
                break;
                case 4:
                    console.log("thrusday")
                    break;
                    case 5:
                        console.log("friday")
                        break;
                        case 6:
                            console.log("struday")
                            break;
                            case 7:
                                console.log("sunday")
                                break;
                                default:
                                    console.log("invalid day")
}

let  light = "off";
switch(light){
    case "green":
        console.log("go")
        break;
        case "red":
            console.log("stop")
            break;
            case "yellow":
                console.log("start the engine")
                break;
                default:
                    console.log("light is not working")
}

let days = "sunday";
switch(days){
    case "saturday":
    case "sunday":
     console.log("weekend days")
     break;
     case "monday":
     case "tuesday":
     case "wednesday":
     case "thursday":
     case "friday":
     console.log("Working days")
     break;
     default:
        console.log("Invalid day")            
}

let a = 5;
let b = 2;
let opreator = "+";
let result = "";
switch(opreator){
    case "+":
        result = a+b
        console.log(result)
        break;
        case "-":
            result = a-b
            console.log(result)
            break;
            case "/":
                result = a/b
                console.log(result)
                break;
                case "*":
                result = a*b
                console.log(result)
                break;
                default:
                    console.log("Enter correct opreator")
}

let order = "pending"
switch(order){
    case "pending":
        console.log("⏳ Waiting for confirmation")
        break;
    case "confrimed":
        console.log("✅ Order confirmed")
        break;
        case "shipped":
            console.log("🚚 On the way")   
        break;
    case "delivered":
        console.log("📦 Delivered")
        break;
    case "cancelled":
        console.log("❌ Cancelled")
        break;
    default:
        console.log("Unknown status")             
}

let month = "july"
switch(month){
    case "December":
    case "january":
    case "February":
        console.log("Winter ❄️")   
        break;
        
    case "March":
    case "April":
            console.log("Spring 🌸")   
            break;
            
    case "May":
    case "June":
    case "july":
    case "August":
              console.log("Summer ☀️")  
              break;
        default:
            console.log("Autumn 🍂")
}


for(let i=1; i<=10; i++){
    if(i%2===0){
        console.log(i)
    }
}


  for(let i=0; i<=10; i++){
    if(i%2!==0){
        console.log(i)
    }
}


for(let i=0; i<=10; i++){
    if(i%2===0){
        console.log(`${i} is even`)
    } else {
        console.log(`${i} is odd`)
    }
}


