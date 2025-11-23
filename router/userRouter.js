const express = require("express");
const router = express.Router();
const { addUser, getData } = require("../controller/userController");





router.get("/", getData);
router.post("/add", addUser);





module.exports = router;
