
const express = require("express");
const database = require("./database");

const app = express();
app.use(express.json());

/* ================= INSERT 5 BOOKS ================= */
app.get("/insert-books", (req, res) => {
  const books = [
    ["Book1", "Author1", 600, "img1.jpg", 10],
    ["Book2", "Author2", 700, "img2.jpg", 5],
    ["Book3", "Author3", 400, "img3.jpg", 8],
    ["Book4", "Author4", 900, "img4.jpg", 3],
    ["Book5", "Author5", 1000, "img5.jpg", 6],
  ];

  database.query(
    "INSERT INTO books (title, author, price, image, available_quantity) VALUES ?",
    [books],
    (err, result) => {
      if (err) return res.send(err);
      res.send("5 Books Inserted");
    }
  );
});

/* ================= 3. PRICE > 500 ================= */

app.get("/books/price", (req, res) => {
  database.query("SELECT * FROM books WHERE price > 500", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

/* ================= 4. GET BOOK BY ID ================= */

app.get("/book/:id", (req, res) => {
  const id = req.params.id;

  database.query("SELECT * FROM books WHERE id = ?", [id], (err, result) => {
    if (err) return res.send(err);

    if (result.length === 0) {
      return res.json({ message: "Book not found" });
    }

    res.json(result[0]);
  });
});

/* ================= 5. ADD BOOK ================= */

app.post("/book", (req, res) => {
  const { title, author, price, image, available_quantity } = req.body;

  if (price <= 0) {
    return res.json({ message: "Price must be greater than 0" });
  }

  // check unique title
  database.query("SELECT * FROM books WHERE title = ?", [title], (err, data) => {
    if (data.length > 0) {
      return res.json({ message: "Title already exists" });
    }

    database.query(
      "INSERT INTO books (title, author, price, image, available_quantity) VALUES (?, ?, ?, ?, ?)",
      [title, author, price, image, available_quantity],
      (err, result) => {
        if (err) return res.send(err);
        res.json({ message: "Book Added" });
      }
    );
  });
});

/* ================= 6. UPDATE PRICE ================= */

app.put("/book/:id", (req, res) => {
  const id = req.params.id;
  const { newPrice } = req.body;

  database.query("SELECT * FROM books WHERE id = ?", [id], (err, data) => {
    if (data.length === 0) {
      return res.json({ message: "Book not found" });
    }

    const oldPrice = data[0].price;

    if (newPrice <= oldPrice) {
      return res.json({
        message: "New price must be higher than old price",
      });
    }

    database.query(
      "UPDATE books SET price = ? WHERE id = ?",
      [newPrice, id],
      (err, result) => {
        if (err) return res.send(err);
        res.json({ message: "Price Updated" });
      }
    );
  });
});

/* ================= 7. DELETE BOOK ================= */
app.delete("/book/:id", (req, res) => {
  const id = req.params.id;

  database.query("SELECT * FROM issued WHERE book_id = ?", [id], (err, data) => {
    if (data.length > 0) {
      return res.json({
        message: "Book is currently issued",
      });
    }

    database.query("DELETE FROM books WHERE id = ?", [id], (err, result) => {
      if (err) return res.send(err);
      res.json({ message: "Book Deleted" });
    });
  });
});

/* ================= 8. USERS AGE > 18 SORT ================= */
app.get("/users", (req, res) => {
  database.query(
    "SELECT * FROM users WHERE age > 18 ORDER BY name ASC",
    (err, result) => {
      if (err) return res.send(err);
      res.json(result);
    }
  );
});

/* ================= 9. SEARCH BY AUTHOR ================= */

app.get("/search", (req, res) => {
  const author = req.query.author;

  database.query(
    "SELECT * FROM books WHERE author LIKE ?",
    [`%${author}%`],
    (err, result) => {
      if (err) return res.send(err);
      res.json(result);
    }
  );
});

/* ================= 10. COUNT BOOKS ================= */

app.get("/count", (req, res) => {
  database.query("SELECT COUNT(*) AS total_books FROM books", (err, result) => {
    if (err) return res.send(err);
    res.json(result[0]);
  });
});

/* ================= SERVER ================= */

app.listen(3000, () => {
  console.log("Server running on port 3000 🚀");
});

