import express from "express";
import logr from "./WinstonLogger.js";

const app = express();
app.use(express.json());


app.use((req, res, next) => {
  logr.info(`User has requested for ${req.method} for ${req.url}`);
  next();
});

app.get("/books", (req, res) => {
  res.send("Showing all books");
});

app.get("/books/book/:id", (req, res) => {
  const id = req.params.id;
  res.send(`Searching for book id ${id}`);
});

app.listen(8080, () => {
  console.log("connected");
});
