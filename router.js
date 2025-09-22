// router.js
var express = require('express');
var router = express.Router();
var { getData, postData, putData, deleteData } = require("./controller");

router.get("/data", getData);
router.post("/data", postData);
router.put("/data/:name", putData);
router.delete("/data/:name", deleteData);

module.exports = router;
