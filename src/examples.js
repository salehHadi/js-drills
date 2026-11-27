export function longString(str1, str2) {
  if (str2.trim().length > str1.trim().length) return str2;

  return str1;
}

export function isPrime(number) {
  if (typeof number !== "number") throw new Error("input must be a number");

  if (number <= 1) return false;

  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) return false;
  }

  return true;
}
