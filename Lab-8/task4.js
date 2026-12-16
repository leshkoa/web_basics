var secretNumber = 54235;
var secretKey = 132523;

var encrypted = secretNumber + secretKey;
var decrypted = encrypted - secretKey;

console.log("Початкове число:", secretNumber);
console.log("Зашифроване число:", encrypted);
console.log("Розшифроване число:", decrypted);