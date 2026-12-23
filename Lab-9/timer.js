const start = Date.now();
let second = 0;

while (second < 10) {
  if (Date.now() - start >= (second + 1) * 1000) {
    second++;
    console.log(second);
  }
}
console.log("Час вийшов");