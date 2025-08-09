const express = require("express");
const bodyParser = require("body-parser");
const ejs = require("ejs");
const mongoose = require("mongoose");

const app = express();

app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

mongoose
  .connect("mongodb://localhost:27017/wickyDB")
  .then(() => console.log("Successfully connected to MongoDB"))
  .catch((err) => console.error("Connection error:", err));

const articleSchema = new mongoose.Schema({
  title: String,
  content: String,
});
const Article = mongoose.model("Article", articleSchema);


app
  .route("/articles")
  .get(function (req, res) {
    // Retrieve all articles from the database
    Article.find({})
      .then((articles) => {
        
        res.send(articles);
      })
      .catch((err) => {
        console.error("Error retrieving posts:", err);
      });
  })
  .post(function (req, res) {
    const newArticle = new Article({
      title: req.body.title,
      content: req.body.content,
    });

    // Save the document to the articles collection
    newArticle
      .save()
      .then(() => {
        console.log("New article saved successfully!");
        res.send("New article saved successfully!");
      })
      .catch((error) => console.error("Error saving articles:", error));
  })
  .delete(function (req, res) {
    Article.deleteMany({})
      .then((result) => {
        console.log("Documents deleted:", result.deletedCount);
        res.send("Documents deleted successfully!");
      })
      .catch((error) => {
        console.error("Error deleting:", error);
      });
  });
app
  .route("/articles/:articleTitle")
  .get(function (req, res) {
    // Find a single document with the title "Sample Title"
    Article.findOne({ title: req.params.articleTitle })
      .then((article) => {
        if (article) {
          console.log("Document found:", article);
          res.send(article);
        } else {
          console.log("No document found with that title.");
        }
      })
      .catch((error) => {
        console.error("Error finding document:", error);
      });
  })
  .put(function(req, res) {
    Article.findOneAndUpdate(
      { title: req.params.articleTitle }, // Filter by title
      { title: req.body.title, content: req.body.content }, // Replace the entire document
      { overwrite: true } // Options: new returns the updated doc; overwrite replaces entire doc
    )
      .then((updatedArticle) => {
        if (updatedArticle) {
          res.send("Successfully updated the article.");
        } else {
          res.send("No article found with that title.");
        }
      })
      .catch((err) => res.send(err));
  })
  .patch(function(req, res) {Article.findOneAndUpdate(
    { title: req.params.articleTitle },
    { $set: req.body } // Only update fields provided in req.body
  )
    .then((updatedArticle) => {
      if (updatedArticle) {
        res.send("Successfully updated the article.");
      } else {
        res.send("No article found with that title.");
      }
    })
    .catch((err) => res.send(err));}).delete(function(req, res) {
    Article.deleteOne({ title: req.params.articleTitle })
      .then((result) => {
        console.log("Deleted successfully:", result);
        res.send("Article Deleted successfully.");
      })
      .catch((error) => {
        console.error("Error deleting:", error);
      });

  });


app.listen(3000, function () {
  console.log("Server started on port 3000");
});