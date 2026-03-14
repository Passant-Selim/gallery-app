const Joi = require("joi");

const gallerySchema = Joi.object({
  title: Joi.string().min(3).max(100),
  image: Joi.string().required()
});

module.exports = gallerySchema;