const express = require("express");
const router = express.Router();
const { sendOtp, verifyOtp } = require("../controllers/otpcontrollers");


router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);

router.get("/hello", (req, res) => {
    res.send("Hello World");
});

module.exports = router;
