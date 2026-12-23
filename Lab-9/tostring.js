console.log(({}).toString());          // [object Object]
console.log([].toString());            // порожній рядок
console.log([1, 2, 3].toString());     // 1,2,3
console.log(Array.prototype.toString === Object.prototype.toString); // false
console.log(Object.prototype.toString.call([1, 2, 3]));             // [object Array]