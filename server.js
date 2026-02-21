const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());

const otpRouter = require("./routes/otpRouters");
app.use("/api", otpRouter);

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB connected"))
.catch(err => console.log(err));



app.listen(5000, () => {
    console.log("Server running on port 5000");
});