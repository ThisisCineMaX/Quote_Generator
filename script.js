const quotes = [
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" }
];

const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");
const tweetLink = document.getElementById("tweet");

function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

function displayQuote() {
  const { text, author } = getRandomQuote();
  quoteEl.classList.remove("fade"); // reset animation
  void quoteEl.offsetWidth; // trigger reflow
  quoteEl.textContent = `"${text}"`;
  authorEl.textContent = `— ${author}`;
  quoteEl.classList.add("fade");

  // Update tweet link
  const tweetText = `${text} — ${author}`;
  tweetLink.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
}

// Copy quote to clipboard
copyBtn.addEventListener("click", () => {
  const fullQuote = `${quoteEl.textContent} ${authorEl.textContent}`;
  navigator.clipboard.writeText(fullQuote)
    .then(() => alert("Quote copied!"))
    .catch(err => alert("Copy failed"));
});

generateBtn.addEventListener("click", displayQuote);
