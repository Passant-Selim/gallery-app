const express = require("express");
const router = express.Router();

const {createImage} = require("../controllers/galleryControllers");
const validateGallery = require("../middleware/galleryValidation");
const {uploadImage} = require("../middleware/uploadImages");

router.post("/", uploadImage, validateGallery, createImage);


module.exports = router;