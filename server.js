const express = require('express');

const session = require('express-session');

const cookieParser = require('cookie-parser');

const app = express();

app.use(cookieParser());

app.use(session({
    secret: 'secretkey',
    resave: false,
    saveUninitialized: true
}));

app.get('/', (req, res) => {

    res.sendFile(__dirname + '/index.html');
});

app.get('/login', (req, res) => {

    const username = req.query.username;

    // Cookie
    res.cookie('username', username);

    // Session
    req.session.user = username;

    res.send(`
        <h2>Welcome ${username}</h2>

        <h3>Cookie Stored:
        ${req.cookies.username}</h3>

        <h3>Session Stored:
        ${req.session.user}</h3>
    `);
});

app.listen(3000, () => {

    console.log('Server running on port 3000');
});