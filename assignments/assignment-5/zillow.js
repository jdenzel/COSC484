const express = require('express')
const app = express()
const port = process.argv[2]; // port 5000 doesnt work on Mac.

const properties = [
  { price: 240000, city: "baltimore" },
  { price: 300000, city: "austin" },
  { price: 400000, city: "austin" },
  { price: 1000000, city: "seattle" },
  { price: 325000, city: "baltimore" },
  { price: 550000, city: "seattle" },
  { price: 250000, city: "boston" }
];

app.get('/v1/zillow/zestimate', (req, res) => {
    if(!req.query.sqft || !req.query.bath || !req.query.bed){
        res.status(404).send("404 Error");
    } else {
        res.status(200).send(`{“zestimate”: ${zestimate(req)}}`);
    }
})

app.get('/v1/zillow/houses', (req, res) => {
    res.status(200).send(`${showProperties(req)}`);
})

app.get('/v1/zillow/prices', (req, res) => {
    if(!req.query.usd) {
        res.status(404).send("404 Error");
        return []
    } else {
        res.status(200).send(`${showAffordable(req)}`);
    }
})

app.use((req, res) => {
  res.status(404).send("404 Error");
});

app.listen(port, () => {
  console.log(`App started on port ${port}`)
})

function zestimate(req) {
    let sqft = Number(req.query.sqft);
    let bed = Number(req.query.bed);
    let bath = Number(req.query.bath);
    let result = sqft * bed * bath * 10;
    return result
}

function showProperties(req) {
    if(!req.query.city) {
        return []
    } else {
        let propertyArr = properties.filter(property => property.city === req.query.city);
        return `${JSON.stringify(propertyArr, null, 2)}`;
    }
}

function showAffordable(req) {
     let affordableArr = properties.filter(property => property.price <= req.query.usd);
     return `${JSON.stringify(affordableArr, null, 2)}`
}