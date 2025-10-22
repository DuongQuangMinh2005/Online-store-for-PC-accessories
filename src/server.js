const mongoose = require("mongoose");
const express = require("express");

const app = express();

const db = require("./config/key").mongoURI;

mongoose
  .connect(db, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected....."))
  .catch((err) => console.log(err));
//rep body
app.use(express.json()); // Used to parse JSON bodies
app.use(express.urlencoded()); //Parse URL-encoded bodies
// test Model
const User = require("./model/User");

const userPut = {
  username: "hohieuthinh",
  password: "123456",
  role: "admin",
};

const user = new User(userPut);
user
  .save()
  .then((data) => {
    console.log("admin:", data);
  })
  .catch((err) => {
    console.error("Error:", err);
  });

app.use("/", require("./router/User"));
const port = process.env.PORT || 8080;
app.listen(port, () =>
  console.log(`Server listening on http://localhost:${port}`)
);
