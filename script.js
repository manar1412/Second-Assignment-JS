var quotes = [
  "Be yourself; everyone else is already taken. — Oscar Wilde",
  "So many books, so little time. — Frank Zappa",
  "A room without books is like a body without a soul. — Cicero",
  "In three words I can sum up everything I've learned about life: it goes on. — Robert Frost",
  "If you tell the truth, you don't have to remember anything. — Mark Twain",
  "To live is the rarest thing in the world. Most people just exist. — Oscar Wilde",
  "Without music, life would be a mistake. — Friedrich Nietzsche",
  "Everything you can imagine is real. — Pablo Picasso",
  "Life is what happens when you're busy making other plans. — John Lennon",
  "Not all those who wander are lost. — J.R.R. Tolkien"
];

var quoteText = document.getElementById("quote-text");
var btn = document.getElementById("btn");

btn.onclick = function () {
  var randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
};
