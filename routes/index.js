require('dotenv').config();  // Load env variables

const secret = process.env.MY_SECRET_KEY;
console.log("My Secret Key is:", secret);

var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

// Your first API route
router.get('/hello', (req, res) => {
  res.json({ message: 'Hello from your backend!' });
});

module.exports = router;
