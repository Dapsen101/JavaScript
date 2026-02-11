//Find Maximum and Minimum
function findMax(arr) {
    return Math.max(...arr);
}
function findMin(arr) {
    return Math.min(...arr);
}

console.log(findMax([1,5,3])); 
console.log(findMin([1,5,3])); 

//Sum of Array
function sumArray(arr) {
    return arr.reduce((total, num) => total + num, 0);
}
console.log(sumArray([1,2,3,4]));

//Filter Array
function filterArray(arr, condition) {
    return arr.filter(condition);
}
console.log(filterArray([1,4,5,2], n => n > 3));