const express = require("express");
const router = express.Router();
const {getStoreAverageRating , getUsersWhoRatedStore} = require("../Controllers/owner.controller.js")


router.post("/storeAverage",getStoreAverageRating)
router.post("/storeRate",getUsersWhoRatedStore)

module.exports = router;
