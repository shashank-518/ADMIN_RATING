const express = require("express");
const router = express.Router();
const {
    getAllStores,
    submitRating,
    updateRating,
    getStoreById,
    getStoreRatingById
} = require("../Controllers/user.controller.js")


router.post("/getAllStores", getAllStores)

router.post("/submitRating",submitRating)

router.post("/updateRating",updateRating)

router.get("/store/:id", getStoreById);

router.get("/rating/:id", getStoreRatingById);



module.exports = router;
