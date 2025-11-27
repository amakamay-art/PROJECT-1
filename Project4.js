function checkNumber(num) {
    if (num % 2 === 0) {
        return "even number";
    } else {
        return "odd number";
    }
}
let num = Number(prompt("Enter a number"));
alert(checkNumber(num));