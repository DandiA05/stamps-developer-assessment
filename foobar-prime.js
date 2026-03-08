function isPrime(n) {
  if (n < 2) return false;

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }

  return true;
}

let result = [];

for (let i = 100; i >= 1; i--) {

  if (!isPrime(i)) {
    if (i % 15 === 0) {
        result.push("FooBar");
    } 
    else if (i % 3 === 0) {
        result.push("Foo");
    } 
    else if (i % 5 === 0) {
        result.push("Bar");
    } 
    else {
        result.push(i);
    }
  }

}

console.log(result.join(" "));