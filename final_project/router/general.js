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
public_users.get('/',async (req, res) => {
    try{
        const getbooks = async () => { return books }; 
        const allBooks = await getbooks();
        res.send(JSON.stringify(allBooks));
    } catch(err) {
        console.log(err.name, err.message);
    }
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',async (req, res) => {
  const getBookByIsbn = async (isbn) => { return books[isbn]};
  const book = await getBookByIsbn(req.params.isbn);
  if (book) {
    res.send(JSON.stringify(book));
  } else {
    res.status(404).send("No books found");
  }
 });
  
// Get book details based on author
public_users.get('/author/:author',async (req, res) => {
  const getBookByAuthor = async (author) => {
    const bookList = Object.values(books);
    return bookList.filter(book => book.author === author);
  };
  const result = await getBookByAuthor(req.params.author);
  if( result.length > 0){
    res.send(JSON.stringify(result));
  } else {
    res.status(404).send(`No books by ${req.params.author} found`);
  }
});

// Get all books based on title
public_users.get('/title/:title',async (req, res) => {
    const getBookByTitle = async (title) => {
        const bookList = Object.values(books);
        return bookList.filter(book => book.title === title);
      };
      const result = await getBookByTitle(req.params.title);
      if( result.length > 0){
        res.send(JSON.stringify(result));
      } else {
        res.status(404).send(`No books with title ${req.params.title} found`);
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
