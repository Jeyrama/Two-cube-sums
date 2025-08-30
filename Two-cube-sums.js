/*
Create a function which checks if a given number n can be written as the sum of two cubes in two different ways:
n=a3+b3=c3+d3n = a^3+b^3 = c^3+d^3n=a3+b3=c3+d3
All the numbers a, b, c and d should be different and greater than 0.

Example:
  1729 --> true   
  // 1729 = 9³ + 10³ = 1³ + 12³

  42   --> false  
  // cannot be expressed as the sum of two cubes in 2 different ways
*/


// Solution

function hasTwoCubeSums(n) {
  let max = n**(1/3) | 0,
      qty = 0,
      i, j;

  for (i = 1; i <= max; i++) {
      for (j = i; j <= max; j++) {
          if (i**3 + j**3 === n) {
            if(++qty > 1) return true;
          }
      }
  }
  return false;
}

// or

function hasTwoCubeSums(n) {
  let cnt = 0;
  let l = Math.cbrt(n / 2);
  for(let i = 1; i < l; i++){
    let cbr = Math.cbrt(n - i * i * i);
    if (cbr == Math.floor(cbr))
      cnt++;
  }
  return cnt >= 2;
}

