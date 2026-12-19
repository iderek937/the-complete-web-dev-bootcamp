import express from "express";

const app = express();
const port = 3000;

function serverConsole(message) {
  console.log(`Server @${port}: ${message}`)
}

app.listen(port, () => {
  serverConsole(`Server running on port ${port}`);
})
