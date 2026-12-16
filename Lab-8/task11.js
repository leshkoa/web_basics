function arrayDiff(arr1, arr2) {
    var result = arr1.slice();

    for (var i = 0; i < arr2.length; i++) {
        var index = result.indexOf(arr2[i]);

        if (index !== -1) {
            result.splice(index, 1);
        }
    }

    return result;
}

console.log("Різниця масивів:", arrayDiff([1, 2, 2, 3, 4, 2], [2, 2, 4]));