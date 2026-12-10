function createdisc(discPerc){
    return function(price){
        let discount=(price*discPerc)/100;
        let finalprice= price-discount;
        return finalprice;
    }
};
let discount10 = createdisc(10);
let discount20= createdisc(20);
let discount30=createdisc(30);
console.log("10% Discount= ",discount10(1100));
console.log("20% Discount= ",discount20(13400));
console.log("30% Discount= ",discount30(10330));