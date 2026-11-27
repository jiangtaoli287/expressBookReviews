const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username)=>{ 
    if (users.find(user => user.username === username)) {
        return true;
    } else {
        return false;
    }
}

const authenticatedUser = (username,password)=>{ 
    const user = users.filter(user => user.username === username);
    return user[0].password === password;
}

//only registered users can login
regd_users.post("/login", (req,res) => {
  const { username, password } = req.body;
  if (isValid(username) && authenticatedUser(username, password)) {
    const accessToken = jwt.sign({ username },"acess",{ expiresIn: 60 * 60 });
    req.session.authorization = { accessToken };
    res.send("You have logged in successfully!");
  } else {
    res.status(404).send("Invalid username or password");
  }
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
