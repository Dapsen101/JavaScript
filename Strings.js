//Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}
console.log(reverseString("hello")); 

//Count Characters
function countCharacters(str) {
    return str.length;
}
console.log(countCharacters("hello")); 

//Capitalize Words
function capitalizeWords(str) {
    return str.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}
console.log(capitalizeWords("hello world"));