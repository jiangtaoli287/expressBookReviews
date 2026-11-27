const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session')
const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;

const app = express();

app.use(express.json());

app.use("/customer",session({secret:"fingerprint_customer",resave: true, saveUninitialized: true}))

app.use("/customer/auth", function auth(req, res, next) {
    const accessToken = req.session.authorization?.accessToken;
    if (!accessToken) {
        return res.status(401).send("Please log in");
    }

    try {
        const { username } = jwt.verify(accessToken, "access");
        req.session.username = username;
    } catch (err) {
        console.log(err.name, err.message);
        return res.status(401).send("Invalid token, please log in");
    }

    next();
});
 
const PORT =5000;

app.use("/customer", customer_routes);
app.use("/", genl_routes);

app.listen(PORT,()=>console.log("Server is running"));
