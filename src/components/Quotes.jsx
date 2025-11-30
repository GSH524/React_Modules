import React, { useState, useEffect } from "react";

const Quotes = () => {
  const quotesList = [
    {
      text: "The best way to get started is to quit talking and begin doing.",
      author: "Walt Disney",
    },
    {
      text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
      author: "Winston Churchill",
    },
    {
      text: "Don't watch the clock; do what it does. Keep going.",
      author: "Sam Levenson",
    },
    {
      text: "Hard work beats talent when talent doesn’t work hard.",
      author: "Tim Notke",
    },
  ];

  const [quoteIndex, setQuoteIndex] = useState(null);

  useEffect(() => {
   setQuoteIndex(Math.floor(Math.random() * quotesList.length));
  }, []);
  if (quoteIndex === null) return <p>Loading...</p>;

  const quote = quotesList[quoteIndex];
  const handleNewQuote = () => {
    let newIndex = Math.floor(Math.random() * quotesList.length);

    while (newIndex === quoteIndex) {
      newIndex = Math.floor(Math.random() * quotesList.length);
    }


    setTimeout(() => {
      setQuoteIndex(newIndex);
    }, 150);
  };
  const handleCopy = () => {
    navigator.clipboard.writeText(`"${quote.text}" — ${quote.author}`);
    alert("Quote copied!");
  };
  const handleTweet = () => {
    const tweetText = `"${quote.text}" — ${quote.author}`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      tweetText
    )}`;
    window.open(url, "_blank");
  };
  return (
    <div className="container py-5 text-center">
      <div className="card p-4 shadow-sm`">
        <p className="quote-text fs-4 fw-semibold">"{quote.text}"</p>
        <p className="quote-author text-muted mb-4">— {quote.author}</p>

        <div className="d-flex justify-content-center gap-3">
          <button className="btn btn-primary" onClick={handleNewQuote}>
            New Quote
          </button>

          <button className="btn btn-success" onClick={handleCopy}>
            Copy Quote
          </button>

          <button className="btn btn-info text-white" onClick={handleTweet}>
            Tweet Quote
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quotes;
