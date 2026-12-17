function maxSubarray(arr) {
    var sum = arr[0], best = arr[0];
    var start = 0, from = 0, to = 0;

    for (var i = 1; i < arr.length; i++) {
        if (sum < 0) {
            sum = arr[i];
            start = i;
        } else {
            sum += arr[i];
        }
        if (sum > best) {
            best = sum;
            from = start;
            to = i;
        }
    }
    console.log(arr.slice(from, to + 1), best);
}

maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]);
