// server.js
const express = require('express'); 
const mongoose = require('mongoose');
const router = require('./router'); 
const server = express();
const Port = 5000;

server.use(express.json());
server.use("/user", router);

mongoose.connect("mongodb+srv://sobika0505:Sobika04052005@sobika.ufmnkvg.mongodb.net/")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

server.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});
