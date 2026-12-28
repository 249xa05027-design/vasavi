function isPrime(num) {
    // Numbers less than or equal to 1 are not prime
    if (num <= 1) {
        return false;
    }

    // Check divisibility from 2 up to the square root of num
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false; // Divisible, so not prime
        }
    }

    return true; // No divisors found, so it is prime
}

// Test the function
const number = 345;
if (isPrime(number)) {
    console.log(number + " is a prime number");
} else {
    console.log(number + " is not a prime number");
}