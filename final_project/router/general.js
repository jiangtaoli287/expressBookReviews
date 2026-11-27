const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  const { username, password } = req.body;
  if (username && password){
    const existed = users.find(user => user.username === username);
    if (!existed) {
        users.push({ username, password });
        res.send("You have registered successfully!");
    } else {
        res.status(409).send("The username has been taken");
    }
  } else {
    res.status(400).send("Use nonempty username and password");
  }
});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
  res.send(JSON.stringify(books));
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (book) {
    res.send(JSON.stringify(book));
  } else {
    res.status(404).send("No books found");
  }
 });
  
// Get book details based on author
public_users.get('/author/:author',function (req, res) {
  const author = req.params.author;
  const bookList = Object.values(books);
  const matches = bookList.filter(book => book.author === author);
  if (matches) {
    res.send(JSON.stringify(matches));
  } else {
    res.status(404).send(`No books by ${author} found`);
  }
});

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
    const title = req.params.title;
    const bookList = Object.values(books);
    const matches = bookList.filter(book => book.title === title);
    if (matches) {
      res.send(JSON.stringify(matches));
    } else {
      res.status(404).send(`No books by ${author} found`);
    }
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
    const isbn = req.params.isbn;
    const book = books[isbn];
    if (book) {
        res.send(JSON.stringify(book.reviews));
    } else {
        res.status(404).send("No books found");
    }
});

module.exports.general = public_users;
