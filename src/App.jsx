import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!query.trim()) {
      setBooks([]);
      setErrorMsg("");
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      const fetchBooks = async () => {
        try {
          setErrorMsg("");
          const response = await axios.get(
            `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
          );
          setBooks(response.data.items || []);
        } catch (err) {
          console.error(err);
          setErrorMsg(err.message + " (This might be a Google API Rate Limit/Quota issue)");
        }
      };

      fetchBooks();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {errorMsg && <p style={{ color: "red" }}>Error: {errorMsg}</p>}
      <ul>
        {books.map((book) => {
          return (
            <li key={book.id}>
              {book.volumeInfo.title}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
