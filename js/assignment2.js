function isPositiveInteger(number) {
    if (Number.isInteger(number) && number > 0) {
        return true;
    } else {
        return false;
    }
}

console.log(isPositiveInteger(5));
console.log(isPositiveInteger(-3));
console.log(isPositiveInteger(3.5));
console.log(isPositiveInteger("10"));