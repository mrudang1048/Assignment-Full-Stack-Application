const express = require("express");
const server = express();
const router = require("../routes/routes");
const { connectDb } = require("../database/databaseConnect");
connectDb();
server.use(express.json());
server.use("/", router);
server.listen(3000, () => {
  console.log("Server is Running @ 3000");
});
