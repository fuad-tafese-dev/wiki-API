# Wiki API

This is a REST API I built while learning back-end development with Node.js, Express and MongoDB. It stores articles, like a small Wikipedia, and other programs can read, create, update and delete those articles through the API.

There are two main routes. `/articles` lets you get all articles, add a new article, or delete all articles. `/articles/:articleTitle` lets you get one article by its title, update it with PUT or PATCH, or delete just that one. Each article only has a title and content, which I defined with a Mongoose schema.

This project helped me understand RESTful routing and the difference between PUT and PATCH, which I did not understand well before. I tested the routes with Postman while building it.

## How to run it

You need Node.js and MongoDB running on your computer:

```
npm install express mongoose body-parser ejs
node app.js
```

The server runs on http://localhost:3000 and connects to a local database called `wikiDB`. Then you can try the routes above with Postman or your browser.

Fuad Tafese — github.com/fuad-tafese-dev
