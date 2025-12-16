const express = require("express");
const router = express.Router();

const { availableSeatData, addBusData, createBooking, getAllBooking } = require("../controller/busesController");



router.post("/add",addBusData);

router.post("/createbooking",createBooking);
router.get("/allbooking", getAllBooking);


router.get("/userbooking/:userId", availableSeatData);
router.get("/available/:seats", availableSeatData);




module.exports = router;
