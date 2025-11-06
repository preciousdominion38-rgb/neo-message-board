const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Set EJS and middleware
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// In-memory messages
let messages = [
  { name: "Dominion", text: "Welcome to NeoBoard!", added: new Date() },
];

// Routes
app.get("/", (req, res) => {
  res.render("index", { messages });
});

app.get("/new", (req, res) => {
  res.render("form");
});

app.post("/new", (req, res) => {
  const { name, text } = req.body;
  if (name && text) {
    messages.push({ name, text, added: new Date() });
  }
  res.redirect("/");
});

app.post("/delete/:index", (req, res) => {
  const index = parseInt(req.params.index);
  if (!isNaN(index)) messages.splice(index, 1);
  res.redirect("/");
});

// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
