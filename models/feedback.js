const mongoose = require("mongoose");
const feedbackSchema = new mongoose.Schema(
    {
        studentname: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },



        message: {
            type: String,


        }
    },
    {
        timestamps: true
    }
);

const Feedback = mongoose.model("Feedback", feedbackSchema);

module.exports = Feedback;












