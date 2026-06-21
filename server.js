const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const client = new MongoClient("mongodb://mongodb:27017");

app.post("/submit", async (req, res) => {
    try {
        await client.connect();

        const db = client.db("company");

        await db.collection("users").insertOne({
            name: req.body.name,
            age: Number(req.body.age),
            city: req.body.city
        });

        res.send("User Saved Successfully");

    } catch (err) {
        console.error(err);
        res.status(500).send("Error");
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});