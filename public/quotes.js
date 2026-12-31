const quotes = [
  { id: 1, author: "Edsger Dijkstra", text: "Simplicity is prerequisite for reliability." },
  { id: 2, author: "Linus Torvalds", text: "Talk is cheap. Show me the code." },
  { id: 3, author: "Donald Knuth", text: "Premature optimization is the root of all evil." }
];

function getAllQuotes() {
  return quotes;
}

function getQuoteById(id) {
  return quotes.find((q) => q.id === Number(id)) || null;
}

module.exports = { getAllQuotes, getQuoteById };