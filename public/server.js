const express = require("express");
const path = require("path");
const { getAllQuotes, getQuoteById } = require("./quotes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/api/quotes", (req, res) => {
  res.json({ count: getAllQuotes().length, data: getAllQuotes() });
});

app.get("/api/quotes/:id", (req, res) => {
  const quote = getQuoteById(req.params.id);
  if (!quote) {
    return res.status(404).json({ error: "Quote not found" });
  }
  res.json(quote);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});