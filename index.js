var mongoose = require("mongoose")
var dotenv = require("dotenv")
var express = require("express")
var cors = require("cors")
var app = express()
var User = require("./models/user")
const bcrypt = require("bcryptjs");
app.use(express.json())
app.use(express.static(__dirname + "/controllers/public"))
dotenv.config()
app.use(cors({ credentials: true }))
mongoose.connect(process.env.MONGO_URI).then(result => {
    console.log("Connected to database")
}).catch(err => {
    console.log("Problem Occured")
})
var adminpassword = ""
bcrypt.hash('admin123', 10).then(result => {
    adminpassword = result
    User.insertOne({ name: 'Admin', email: 'admin@gmail.com', password: adminpassword, role: 'admin' }).then(result => {
        console.log("Admin created")
    }).catch(err => {

    })
})


// ===============================
// ROUTES
// ===============================
const userRoutes = require("./routes/userRoutes");
app.use("/api/auth", userRoutes);
const courseRoutes = require("./routes/courseRoutes");
app.use("/api/courses", courseRoutes);
const admissionRoutes = require("./routes/admissionRoutes");
app.use("/api/admissions", admissionRoutes);
const feedbackRoutes = require("./routes/feedbackRoutes");
app.use("/api/feedbacks", feedbackRoutes);
const contactRoutes = require("./routes/contactusRoutes");
app.use("/api/contacts", contactRoutes);

app.listen(process.env.PORT, () => {
    console.log("Server started")
})