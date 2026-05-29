const express = require("express");
const path = require("path");
const router = require("../routes/routes");
const { connectDb } = require("../database/databaseConnect");
connectDb();
const server = express();
server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.set("view engine", "ejs");
server.set("views", path.resolve("./views"));

server.use("/", router);
server.listen(3000, () => {
  console.log("Server is Running @ 3000");
});
