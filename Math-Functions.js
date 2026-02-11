//Factorial
function factorial(n) {
    if(n === 0 || n === 1) return 1;
    let result = 1;
    for(let i = 2; i <= n; i++) result *= i;
    return result;
}
console.log(factorial(5)); 

//Prime Number Check
function isPrime(n) {
    if(n <= 1) return false;
    for(let i = 2; i <= Math.sqrt(n); i++) {
        if(n % i === 0) return false;
    }
    return true;
}
console.log(isPrime(7)); 
console.log(isPrime(10)); 

//Fibonacci Sequence
function fibonacci(n) {
    const seq = [0, 1];
    for(let i = 2; i < n; i++) {
        seq.push(seq[i-1] + seq[i-2]);
    }
    return seq.slice(0, n);
}
console.log(fibonacci(7))