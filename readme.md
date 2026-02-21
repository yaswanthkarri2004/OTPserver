# 🚀 OTP Gateway API

A production-ready OTP (One-Time Password) service built using Node.js, Express, MongoDB, and Docker.  
This API allows developers to integrate secure OTP-based authentication into their applications.

---

## 📌 Features

- Secure OTP Generation
- Send OTP via Email (SMTP / Nodemailer)
- OTP Verification
- MongoDB Storage
- Docker Support
- Easy API Integration

---

## 🧱 Tech Stack

- Node.js
- Express.js
- MongoDB
- Nodemailer
- Docker

---

## 📂 Project Structure

OTPserver/
│── controllers/
│── models/
│── routes/
│── config/
│── server.js
│── package.json
│── Dockerfile
│── .env

---

## ⚙️ Environment Variables

Create a .env file:

PORT=5000  
MONGO_URI=mongodb://localhost:27017/otpDB  
EMAIL=your_email@gmail.com  
EMAIL_PASS=your_app_password  

⚠️ Do not push .env file to GitHub

---

## 🚀 Installation

Clone the repository:

git clone https://github.com/yaswanthkarri2004/OTPserver.git  
cd OTPserver  

Install dependencies:

npm install  

Run the server:

npm start  

Server runs at:  
http://localhost:5000  

---

## 🐳 Docker Setup

Build image:

docker build -t otp-server .  

Run container:

docker run -d --name otp-app -p 5000:5000 -e MONGO_URI="mongodb://host.docker.internal:27017/otpDB" -e EMAIL="your_email@gmail.com" -e EMAIL_PASS="your_app_password" otp-server  

View logs:

docker logs -f otp-app  

Stop container:

docker stop otp-app  

---

## 🔗 API Endpoints

### Send OTP

POST /send-otp  

Request:

{
  "email": "user@gmail.com"
}

Response:

{
  "success": true,
  "message": "OTP sent successfully"
}

---

### Verify OTP

POST /verify-otp  

Request:

{
  "email": "user@gmail.com",
  "otp": "123456"
}

Response:

{
  "success": true,
  "message": "OTP verified"
}

---

## 💻 Example Usage

fetch("http://localhost:5000/send-otp", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    email: "user@gmail.com"
  })
});

---

## 💡 Use Cases

- User Authentication
- Password Reset
- Two-Factor Authentication (2FA)

---

## 🔮 Future Improvements

- SMS OTP Integration
- JWT Authentication
- API Key System
- Rate Limiting
- Redis Integration
- Deployment

---

## 👨‍💻 Author

Yaswanth Karri  
Computer Science Engineering Student  

---

## ⭐ Support

If you like this project, give it a star!

---

## 📜 License

MIT License