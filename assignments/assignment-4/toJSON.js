import fs from 'fs';

const fileName = process.argv[2];
if(process.argv.length > 3) {
    console.error('Too many arguments in command');
} else {
    var buffer = fs.readFileSync(fileName);
    var output = buffer.toString().split("\n");

    if(output.length < 3) {
        console.error("There should be a minimum of three lines in the text file");
    } else {
        const personObject = {
        "fname": output[0],
        "lname": output[1],
        "location": output[2],
        "other": (function() {
            if (output.length > 3) {
                return output.slice(3).join(" ");
            } else {
                return "N/A";
            }
        })(),
    }
    console.log(personObject);
    }
}
