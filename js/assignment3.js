function calculateAverage(arr) {
   
    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] !== 'number' || !Number.isInteger(arr[i])) {
            console.log("Error");
            return null;
        }
    }
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    let average = sum / arr.length;
    console.log(average);
    return average;
}

console.log(calculateAverage([1,3,5]));
console.log(calculateAverage([1,"two", 3]));
console.log(calculateAverage("not an array"));
