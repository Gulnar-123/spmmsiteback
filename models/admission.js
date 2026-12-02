const mongoose = require("mongoose");
const admissionSchema = new mongoose.Schema(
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

        coursename: {
            type: String,
            required: true
        },

        collegename: {
            type: String,

        }
    },
    {
        timestamps: true
    }
);

const Admission = mongoose.model("Admission", admissionSchema);

module.exports = Admission;












