const mongoose = require("mongoose");

const gallerySchema = new mongoose.Schema({
    title: {
        type: String
    },
    image: {
    type: String,
    required: true
  }
});


const Gallery = mongoose.model("Gallery", gallerySchema);

module.exports = Gallery;