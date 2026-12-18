import { readFile, writeFile } from 'node:fs/promises';

// async function saveFile() {
//   try {
//     await writeFile('message.txt', "Hey, there!");
//     console.log('File written successfully');
//   } catch (err) {
//     console.error('Error writing file:', err);
//   }
// }
//
// saveFile();

async function displayFile() {
  try {
    const message = await readFile('message.txt', 'utf8')
    console.log(message);
  } catch (err) {
    console.error(err);
  }
}

displayFile();

// const fs = require('node:fs');
//
// fs.writeFile('example.txt', 'Hello, Node.js!', 'utf8', (err) => {
//   if (err) {
//     console.error('Error writing file:', err);
//     return;
//   }
//   console.log('File written successfully');
// });
