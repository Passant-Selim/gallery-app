const gallerySchema = require("../validations/gallerySchema");

const validateGallery = (req, res, next) => {

  const data = {
    title: req.body.title,
    image: req.file ? req.file.filename : undefined
  };

  const { error } = gallerySchema.validate(data);

  if (error) {
    return res.status(400).json({
      message: error.details.map((err) => err.message),
    });
  }

  next();
};

module.exports = validateGallery;