let a = 12;
let b = 25;
let c = 8;

let maior;

if (a >= b && a >= c) {
    maior = a;
} else if (b >= a && b >= c) {
    maior = b;
} else {
    maior = c;
}

console.log("O maior número é " + maior);