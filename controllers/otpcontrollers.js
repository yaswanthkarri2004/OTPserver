const Otp = require('../models/OTP');
const transporter = require('../utils/mailer');

// Generate random 6 digit OTP
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

exports.sendOtp = async (req, res) => {
    try {
        const { email } = req.body;

        const otp = generateOTP();

        // Save OTP in DB
        await Otp.create({ email, otp });

        console.log("OTP:", otp); // for testing

        await transporter.sendMail({
            from: `"OTP Service" <${process.env.EMAIL}>`,
            to: email,
            subject: "Your OTP Code",
            html: `
                <h2>Your OTP is: ${otp}</h2>
                <p>This OTP is valid for 5 minutes.</p>
            `
        });

        res.json({
            success: true,
            message: "OTP sent to email"
        })

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const record = await Otp.findOne({ email, otp });

        if (!record) {
            return res.status(400).json({
                success: false,
                message: "Invalid or expired OTP"
            });
        }

        res.json({
            success: true,
            message: "OTP verified"
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
