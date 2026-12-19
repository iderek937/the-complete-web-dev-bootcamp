import express from "express";
const app = express();
const PORT = 3000;

function serverConsole(message) {
  console.log(`Server @${PORT}: ${message}`);
}

app.listen(PORT, () => {
  serverConsole(`Server running on ${PORT}`);
});

app.get('/', (req, res) => {
  serverConsole(req.rawHeaders);
  res.send("<div>Home Page</div>");
})

app.get('/contact', (req, res) => {
  res.send("<div>Contact Page</div>");
})

app.get('/about', (req, res) => {
  res.send("<div>About Page</div>");
})
