
let arr1 = [1, 2, 3, 4, 5];
let arr2 = [3, 4, 5, 6, 7];
let set = new Set(arr1);
let common = arr2.filter(function(num) {

    return set.has(num);

});
console.log("Common Elements:", common);