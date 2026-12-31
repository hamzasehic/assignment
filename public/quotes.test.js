const test = require("node:test");
const assert = require("node:assert/strict");
const { getAllQuotes, getQuoteById } = require("./quotes");

test("getAllQuotes returns a non-empty array of quotes", () => {
  const result = getAllQuotes();
  assert.ok(Array.isArray(result));
  assert.equal(result.length, 3);
});

test("getQuoteById returns the correct quote or null", () => {
  const quote = getQuoteById(2);
  assert.equal(quote.author, "Linus Torvalds");
  assert.equal(getQuoteById(999), null);
});