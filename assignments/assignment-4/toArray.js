const argument = process.argv;

let numbArr = argument.slice(2);
let evenNum = []

let insideArr = ""

numbArr.forEach((number) => {
    if(number % 2 == 0) {
        evenNum.push(number);
    }
})

for(let i = 0; i < evenNum.length; i++) {
    insideArr = evenNum.join(", ");
}

console.log(`The array contains: ${insideArr}`);
console.log(`The length of the array is: ${evenNum.length}`);