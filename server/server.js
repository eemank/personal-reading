
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "MARGIN API is running" });
});

// Search books using Open Library
app.get("/api/books", async (req, res) => {
  const query = req.query.q?.trim();

  if (!query) {
    return res.status(400).json({
      message: "Please enter a book title or author to search.",
    });
  }

  try {
    const response = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=20`
    );

    if (!response.ok) {
      throw new Error(`Open Library returned HTTP ${response.status}`);
    }

    const data = await response.json();

    const books = data.docs.map((book) => ({
      id: book.key,
      title: book.title || "Untitled",
      author: book.author_name?.[0] || "Unknown author",
      year: book.first_publish_year || "Unknown",
      cover: book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : null,
      subjects: book.subject?.slice(0, 3) || [],
    }));

    res.json({
      total: data.numFound,
      books,
    });
  } catch (error) {
    console.error("Book search failed:", error.message);

    res.status(502).json({
      message:
        "We couldn't retrieve books from Open Library. Please check your internet connection and try again.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`MARGIN API running at http://localhost:${PORT}`);
});
