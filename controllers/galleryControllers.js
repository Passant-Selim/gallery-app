const Gallery = require("../models/Gallery");

const createImage = async (req, res) => {
    try {
      const { title} = req.body;

        if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required"
      });
    }

        const gallery = await Gallery.create({
            title, 
            image:  req.file.filename
        })
        
            res.json({
                success: true,
                message: 'image uploaded',
                data: gallery
            })
         
    } catch (error) {
        console.log(error);
    }
}

module.exports = {createImage};