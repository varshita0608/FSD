// function lineofstar() {
//     // for(let i =0;i<5;i++){
//     //     console.log("*");
//     // }
//     console.log("*".repeat(5))
// }

// lineofstar()
// console.log("hello")
// lineofstar()
// console.log("world")
// lineofstar()

//use of for loop, while loop, do while loop, for in loop, for of loop, break and continue statements
 for(let i=0;i<5;i++){
    if(i==3){
        break;
    }
    console.log(i)
 }

 let j=0;
 while(j<5){
    if(j==3){
        j++;
        continue;
    }
    console.log(j)
    j++;
 }

 let k=0;
 do{
    if(k==3){
        k++;
        continue;
    }
    console.log(k)
    k++;
 }while(k<5)