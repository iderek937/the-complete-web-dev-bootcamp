/*
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/

import { input } from "@inquirer/prompts";
import { createWriteStream, writeFile } from "fs";
import { image } from "qr-image";

const answer = await input({
  message: 'Enter the URL'
});

if (answer) {
  writeFile('URL.txt', answer, 'utf8', (err) => {
    console.error(err);
  });
  const code = image(answer);
  code.pipe(createWriteStream('qr_img.png'))
}
