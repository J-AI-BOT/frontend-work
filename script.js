const quotes = [

  {
    quote: "When you stop expecting people to be perfect, you can like them for who they are.",
    author: "Donald Miller"
  },

  {
    quote: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde"
  },

  {
    quote: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt"
  },

  {
    quote: "Dream big and dare to fail.",
    author: "Norman Vaughan"
  }

];

let currentIndex = 0;

function showQuote(index){
  document.getElementById("quote").innerText =
    quotes[index].quote;

  document.getElementById("author").innerText =
    "- " + quotes[index].author;
}

function newQuote(){

  currentIndex = Math.floor(Math.random() * quotes.length);

  showQuote(currentIndex);
}

function prevQuote(){

  currentIndex--;

  if(currentIndex < 0){
    currentIndex = quotes.length - 1;
  }

  showQuote(currentIndex);
}
