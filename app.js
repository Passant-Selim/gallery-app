require("dotenv").config();
require("./db/database");

const express = require("express");
const app = express();

app.use(express.json());

const gallery = require("./routes/galleryRoutes");
app.use("/api/gallery", gallery);


const port = process.env.PORT;

app.listen(port, () => {
    console.log(`server is running on ${port}`);
})