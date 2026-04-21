const express = require("express");
const database = require("./database");
const app = express();

app.use (express.json());

/*     INSERT 5 BOOKS     */

app.get("/insert-books", (request, response) => {
  const books = [
    ["Book1", "Author1", 600, "img1.jpg", 8],
    ["Book2", "Author2", 700, "img2.jpg", 5],
    ["Book3", "Author3", 400, "img3.jpg", 8],
    ["Book4", "Author4", 900, "img4.jpg", 3],
    ["Book5", "Author5", 800, "img5.jpg", 6],
  ];

  database.query(
    "INSERT INTO books (title, author, price, image, available_quantity) VALUES ?",
    [books],
    (err, result) => {
      if (err) {
        console.log(err);
        return response.send("Error");
      }

      response.send("5 Books Inserted");
    }
  );
});

/* ================= 4. GET BOOK BY ID ================= */
app.get("/book/:id", (req, res) => {
  const id = req.params.id;

  database.query("SELECT * FROM books WHERE id = ?", [id], (err, result) => {
    if (err) return res.send(err);

    if (result.length === 0) {
      return res.json({ message: "Book is not found" });
    }

    res.json(result[0]);
    
  });

});


/* ================= SERVER ================= */

app.listen(3000, () => {
  console.log("Server running on port 3000 🚀");
});


