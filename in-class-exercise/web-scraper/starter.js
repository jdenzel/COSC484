const axios = require('axios');
const cheerio = require('cheerio');


axios.get('https://news.ycombinator.com/') // fetches entire html page
    .then((response) => {
        var $ = cheerio.load(response.data); // $ is a selector variable
        var total = 0;
        $("span.score").each(function(i, element) {  // prints out all of the titles it fetches
            var points = parseInt($(this).text().replace('points', '')) // replaces points to empty string
            total += points;

        })
        console.log(total); // prints total points
    })
    .catch((error) => {
        console.error('Fetch error', error)
    });