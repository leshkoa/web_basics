function addStrings(num1, num2) {
    var i = num1.length - 1;
    var j = num2.length - 1;
    var carry = 0;
    var result = "";

    while (i >= 0 || j >= 0 || carry > 0) {
        var a = 0;
        var b = 0;

        if (i >= 0) {
            a = Number(num1[i]);
        }
        if (j >= 0) {
            b = Number(num2[j]);
        }

        var sum = a + b + carry;
        result = (sum % 10) + result;
        carry = Math.floor(sum / 10);

        i--;
        j--;
    }

    return result;
}

console.log("Сума:", addStrings("99999999999999999999999", "123456789012345678901"));