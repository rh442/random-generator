var express = require('express');
var router = express.Router();
const fs = require('fs');

/* GET home page. */
router.get('/', function (req, res, next) {
  fs.readFile('./data/data.json', 'utf8', function (err, data) {
    if (err) {
      console.log(err);
      res.statusCode = 404;
      res.send("Sorry Not Found");
    }
    //no problems return item
    let items = JSON.parse(data);

    let randomIndex = Math.floor(Math.random() * items.length);
    let randomData = items[randomIndex]

    res.render('index', {
      randomData: randomData,
      data: data
    });

  })
});

module.exports = router;
