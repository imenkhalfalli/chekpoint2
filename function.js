// Factorial
function factorial(n) {
    if (n < 0) {
        throw new Error("No factorial for negative numbers");
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Prime number check
function isPrime(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;

    let i = 5;
    while (i * i <= n) {
        if (n % i === 0 || n % (i + 2) === 0) {
            return false;
        }
        i += 6;
    }
    return true;
}

// Fibonacci sequence
function fibonacci(nTerms) {
    if (nTerms <= 0) return [];
    if (nTerms === 1) return [0];

    const seq = [0, 1];
    while (seq.length < nTerms) {
        seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
    }
    return seq;
}