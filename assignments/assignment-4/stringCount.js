import fs from 'fs';

const fileName = process.argv[2];

var buffer = fs.readFileSync(fileName);
var output = buffer.toString().split(" ");
let reservedWords = ['towson', 'cis', 'web', 'development'];
let count = 0;

for(let i = 0; i < output.length; i++) {
    for(let j = 0; j < reservedWords.length; j++) {
        if(output[i].toLowerCase() == reservedWords[j]) {
            count++;
        }
    }
}

console.log(`The total number of occurrences is: ${count}`);