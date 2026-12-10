//sum of digits of 5 digit number
let num=12345;
let sum=0;
while(num>0){
    let digit=num%10;
    sum+=digit;
    num=Math.floor(num/10);
}
console.log("Sum of digits:",sum)

//digits reversal 
let number=234;
let rev=0;
while(number>0){
    let digit=number%10;
    rev=rev*10+digit;
    number=Math.floor(number/10);
}
console.log("Reversed number:",rev)

//fibonacci series
let n=10;
let a=0,b=1;
console.log("Fibonacci series:");
for(let i=0;i<n;i++){
    console.log(a);
    let next=a+b;
    a=b;
    b=next;
}

//prime number check
let primeNum=29;
let isPrime=true;
if(primeNum<=1){
    isPrime=false;
}else{
    for(let i=2;i<=Math.sqrt(primeNum);i++){
        if(primeNum%i==0){
            isPrime=false;
            break;
        }
    }
}
if(isPrime){
    console.log(primeNum,"is a prime number");
}else{
    console.log(primeNum,"is not a prime number");
}   
