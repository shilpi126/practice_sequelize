const express = require("express");
const router = express.Router();

const { availableSeatData, addBusData } = require("../controller/busesController");



router.post("/add",addBusData);
router.get("/available/:seats", availableSeatData);




module.exports = router;
