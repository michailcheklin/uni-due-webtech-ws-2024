const express = require("express");
const path = require("path");
const mongoose = require("mongoose");

PORT = process.env.PORT | 3000;
MONGO_URI = "mongodb://127.0.0.1:27017/express-lecture";

const app = express();

app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB", error);
    process.exit(1);
  });

app.get("/", (_, res) => {
  res.render("index");
});



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});