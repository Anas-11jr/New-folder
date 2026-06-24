import { useState } from "react";


function App() {
  const [quote, setQuote] = useState("Click the button to get a quote");
  const [author, setAuthor] = useState("");
  const [id, setid] = useState("");

  const[name, setname] = useState("this is a name before function call");
  


  const getQuote = async () => {

    const response = await fetch(
      "https://dummyjson.com/quotes/random"
    );

    const data = await response.json();
    setid(data.id);
    setQuote(data.quote);
    setAuthor(data.author);
    setname("this is a name after function call");
    
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <h1>Random Quote Generator</h1>

      <p
        style={{
          maxWidth: "600px",
          textAlign: "center",
          fontSize: "20px",
        }}
      >
        "{quote}"
      </p>

      <h3>{author}</h3>
      <h2>{id}</h2>
      <h2>{name}</h2>

      <button onClick={getQuote}>
        Get New Quote
      </button>
    </div>
  );
}

export default App;