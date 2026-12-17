function sum(...sum){
     let total = 0;
    for(let i=0; i<sum.length; i++){
        total = total + sum[i];
    }
    return total;
}
    console.log(sum(10,20,30))

function average(...marks){
    let total = 0;
    for(let i=0; i<marks.length; i++){
        total = total+marks[i]
    }
    return total/marks.length;
}
 console.log(average(10,20,30))

function multiplyAll(...nums){
  let total = 1;
  for(let i=0; i<nums.length; i++){
    total *= nums[i];
  }
  return total;
}
 console.log(multiplyAll(2,1,30))
