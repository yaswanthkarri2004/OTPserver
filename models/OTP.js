const mongo = require('mongoose');

const otpschema = new mongo.Schema({
    email: String,
    otp: String,
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 300 // auto delete after 5 min
    }
})

module.exports = mongo.model('otp', otpschema)