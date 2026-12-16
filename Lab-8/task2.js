var varString = "100";
var varNumber = 25;
console.log("До:", typeof varString, typeof varNumber);

varString = Number(varString);
varNumber = String(varNumber);
console.log("Після:", typeof varString, typeof varNumber);