import fs from 'fs';
const argument = process.argv;

let directory = argument[2];
let fileType = argument[3]
let count = 0;

fs.readdir(directory, (err, files) => {
    if (err) {
        console.error("Error reading directory:", err);
        return;
    } 

    count = files.reduce((acc, file) => {
                return file.endsWith(fileType) ? acc + 1 : acc;
            }, 0);

    if(count != 0) {
        console.log(`There are ${count} files in the ${directory}  containing the file extension: ${fileType}`);
    } else {
        console.log(`There are no files in the ${directory} containing the file extension: ${fileType}`);
    }
});