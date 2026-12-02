const mongoose = require("mongoose");
const courseSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        duration: {
            type: String,
            required: true,
            lowercase: true,
            trim: true
        },

        fees: {
            type: Number,
            required: true
        },

        syllabus: {
            type: String,
            required: true
        },
        image: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Course = mongoose.model("Course", courseSchema);

module.exports = Course;












