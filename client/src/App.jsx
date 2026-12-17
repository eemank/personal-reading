
import { useEffect, useState } from "react";
import {
  BookOpen, Search, Plus, Trash2, Bookmark,
  Sparkles, Library, ArrowRight, RefreshCw,
  AlertCircle, X, Menu, Feather, Check
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

const API = "https://openlibrary.org/search.json";

const DEMO = new URLSearchParams(window.location.search).get("demo");

function App() {
  const [books, setBooks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("margin-books")) || [];
    } catch {
      return [];
    }
  });

  const [results, setResults] = useState([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [demo, setDemo] = useState(DEMO || "normal");
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("margin-books", JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    if (demo === "loading") {
      setStatus("loading");
      return;
    }
    if (demo === "error") {
      setStatus("error");
      setMessage("We couldn't connect to Open Library. Check your connection and try again.");
      return;
    }
    if (demo === "empty") {
      setStatus("empty");
      return;
    }
    setStatus("idle");
  }, [demo]);

  
const searchBooks = async (e) => {
  e?.preventDefault();
  if (!query.trim()) return;

  setDemo("normal");
  setStatus("loading");
  setMessage("");

  try {
    const response = await fetch(
      `${API}?q=${encodeURIComponent(query)}&limit=20`
    );

    if (!response.ok) {
      throw new Error(
        "Open Library couldn't retrieve your books. Please try again."
      );
    }

    const data = await response.json();

    const foundBooks = (data.docs || []).map((book) => ({
      id: book.key,
      title: book.title || "Untitled",
      author: book.author_name?.[0] || "Unknown author",
      year: book.first_publish_year || "Unknown",
      cover: book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : null,
      subjects: book.subject?.slice(0, 3) || [],
    }));

    setResults(foundBooks);
    setStatus(foundBooks.length ? "success" : "empty-results");

  } catch (error) {
    setMessage(
      error.message || "Something went wrong. Please try again."
    );
    setStatus("error");
  }
};

  const addBook = (book) => {
    if (books.some((item) => item.id === book.id)) return;
    setBooks((previous) => [...previous, book]);
  };

  const removeBook = (id) => {
    setBooks((previous) => previous.filter((book) => book.id !== id));
  };

  const retry = () => {
    if (query.trim()) searchBooks();
    else {
      setDemo("normal");
      setStatus("idle");
    }
  };

  const saved = (id) => books.some((book) => book.id === id);

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon"><BookOpen size={21} /></span>
          <span>MARGIN<span className="brand-dot">.</span></span>
        </a>

        <nav className="nav-links">
          <a href="#library">My library</a>
          <a href="#discover">Discover</a>
          <a href="#about">Our philosophy</a>
        </nav>

        <a href="#library" className="nav-cta">
          My collection <Bookmark size={15} />
          <span>{books.length}</span>
        </a>
      </header>

      <main className="main-content">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <Sparkles size={14} />
              YOUR PERSONAL READING SANCTUARY
            </div>

            <h1>
              Make room for
              <br />
              <span>better stories.</span>
            </h1>

            <p>
              A little corner of the internet for the books
              you love, the ideas you chase, and the worlds
              you have yet to discover.
            </p>

            <div className="hero-actions">
              <a href="#discover" className="primary-btn">
                Explore books <ArrowRight size={17} />
              </a>
              <a href="#library" className="secondary-btn">
                Your collection
              </a>
            </div>

            <div className="hero-note">
              <span className="note-line" />
              READ AT YOUR OWN PACE.
            </div>
          </div>

          <div className="hero-art">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="book-stack">
              <div className="book-cover cover-one">
                <span>THE ART OF</span>
                <strong>NOTICING</strong>
                <small>Small things. Big worlds.</small>
              </div>
              <div className="book-cover cover-two">
                <span>AN EXPLORATION OF</span>
                <strong>QUIET<br />WONDER</strong>
                <small>NOTES ON LIFE</small>
              </div>
              <div className="book-cover cover-three">
                <span>THE CREATIVE</span>
                <strong>MIND</strong>
                <small>IDEAS IN MOTION</small>
              </div>
            </div>

            <div className="floating-note note-top">
              <Sparkles size={15} />
              <span>Find your next favourite</span>
            </div>
            <div className="floating-note note-bottom">
              <BookOpen size={16} />
              <span>Every book begins somewhere.</span>
            </div>
          </div>
        </section>

        <section className="stats-panel">
          <div className="stat-item">
            <span className="stat-icon"><Library /></span>
            <div>
              <strong>{books.length.toString().padStart(2, "0")}</strong>
              <span>BOOKS COLLECTED</span>
            </div>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-icon"><Bookmark /></span>
            <div>
              <strong>{books.length === 0 ? "01" : books.length.toString().padStart(2, "0")}</strong>
              <span>YOUR READING JOURNEY</span>
            </div>
          </div>
          <div className="stat-divider" />
          <div className="stat-quote">
            <span>“</span>
            <p>A reader lives a thousand lives before he dies.</p>
          </div>
        </section>

        <section className="library-section" id="library">
          <div className="section-heading">
            <div>
              <div className="eyebrow">A SPACE THAT'S YOURS</div>
              <h2>Your <span>library.</span></h2>
              <p>All the stories you're saving for later.</p>
            </div>
            <button className="outline-btn" onClick={() => setSearchOpen(true)}>
              <Plus size={17} /> Add a book
            </button>
          </div>

          {demo === "loading" ? (
            <div className="state-card loading-state">
              <div className="loader-orbit"><BookOpen size={30} /></div>
              <h3>Gathering your library...</h3>
              <p>We're bringing your reading space together.</p>
              <div className="skeleton-row">
                <div className="skeleton" />
                <div className="skeleton" />
                <div className="skeleton" />
              </div>
            </div>
          ) : demo === "error" ? (
            <div className="state-card error-state">
              <div className="state-symbol error-symbol">
                <AlertCircle size={30} />
              </div>
              <span className="state-label">A LITTLE DETOUR</span>
              <h3>We couldn't reach your library.</h3>
              <p>{message}</p>
              <button className="primary-btn" onClick={retry}>
                <RefreshCw size={16} /> Try again
              </button>
            </div>
          ) : demo === "empty" || books.length === 0 ? (
            <div className="state-card empty-state">
              <div className="empty-illustration">
                <div className="empty-book book-a" />
                <div className="empty-book book-b" />
                <div className="empty-book book-c" />
                <Sparkles className="empty-spark" size={24} />
              </div>
              <span className="state-label">A FRESH BEGINNING</span>
              <h3>Your next chapter starts here.</h3>
              <p>
                This is your personal reading list. Save books that
                catch your eye, keep track of what you want to read,
                and build a collection that feels like you.
              </p>
              <button className="primary-btn" onClick={() => setSearchOpen(true)}>
                <Plus size={17} /> Find your first book
              </button>
              <span className="empty-footnote">YOUR STORY. YOUR SHELF. YOUR PACE.</span>
            </div>
          ) : (
            <div className="saved-grid">
              {books.map((book) => (
                <motion.article
                  layout
                  key={book.id}
                  className="saved-card"
                >
                  <div className="saved-cover">
                    {book.cover ? (
                      <img src={book.cover} alt={book.title} />
                    ) : (
                      <div className="cover-placeholder"><BookOpen size={35} /></div>
                    )}
                  </div>
                  <div className="saved-info">
                    <span className="state-label">SAVED TO YOUR SHELF</span>
                    <h3>{book.title}</h3>
                    <p>{book.author}</p>
                    <button className="remove-btn" onClick={() => removeBook(book.id)}>
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </section>

        <section className="discover-section" id="discover">
          <div className="discover-heading">
            <div>
              <div className="eyebrow">THE WORLD IS A BOOK</div>
              <h2>Find your next <span>read.</span></h2>
              <p>Search millions of books and save the ones that speak to you.</p>
            </div>
            <Feather className="discover-feather" size={48} />
          </div>

          <form className="search-form" onSubmit={searchBooks}>
            <Search size={20} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, author, or keyword..."
            />
            <button type="submit">Discover <ArrowRight size={16} /></button>
          </form>

          {status === "loading" && demo !== "loading" && (
            <div className="search-message">
              <div className="mini-spinner" />
              Searching the shelves...
            </div>
          )}

          {status === "error" && demo === "normal" && (
            <div className="search-error">
              <AlertCircle size={19} />
              <div><strong>Search unsuccessful</strong><p>{message}</p></div>
              <button onClick={retry}>Retry</button>
            </div>
          )}

          {status === "empty-results" && (
            <div className="search-message">
              <BookOpen size={22} />
              No books found. Try a different title or author.
            </div>
          )}

          {status === "success" && (
            <div className="results-grid">
              {results.map((book) => (
                <motion.article layout key={book.id} className="result-card">
                  <div className="result-cover">
                    {book.cover ? (
                      <img src={book.cover} alt={book.title} />
                    ) : (
                      <div className="cover-placeholder"><BookOpen /></div>
                    )}
                    <span className="cover-year">{book.year}</span>
                  </div>
                  <div className="result-info">
                    <h3>{book.title}</h3>
                    <p>{book.author}</p>
                    <button
                      className={saved(book.id) ? "added-btn" : "add-btn"}
                      disabled={saved(book.id)}
                      onClick={() => addBook(book)}
                    >
                      {saved(book.id) ? <><Check size={15} /> Added</> : <><Plus size={15} /> Add to list</>}
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </section>

        <section className="philosophy" id="about">
          <span className="philosophy-mark">M.</span>
          <p>“A book is a dream that you hold in your hands.”</p>
          <span className="philosophy-caption">— NEIL GAIMAN</span>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#"><BookOpen size={19} /> MARGIN.</a>
        <span>MADE FOR THE LOVE OF READING.</span>
        <span>© 2026 MARGIN</span>
      </footer>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              className="modal-card"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSearchOpen(false)}>
                <X size={19} />
              </button>
              <div className="eyebrow">GROW YOUR COLLECTION</div>
              <h2>Every great shelf<br /><span>starts with one.</span></h2>
              <p>Search for a book in the discovery section below.</p>
              <button className="primary-btn" onClick={() => {
                setSearchOpen(false);
                document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
              }}>
                Explore books <ArrowRight size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="demo-tools">
        <span>REVIEW STATES</span>
        {["normal", "loading", "error", "empty"].map((mode) => (
          <button
            key={mode}
            className={demo === mode ? "demo-active" : ""}
            onClick={() => {
              setDemo(mode);
              window.history.replaceState(
                {},
                "",
                mode === "normal" ? "/" : `/?demo=${mode}`
              );
            }}
          >
            {mode}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
