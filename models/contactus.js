const mongoose = require("mongoose");
const contactusSchema = new mongoose.Schema(
    {
        name: {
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



        contactno: {
            type: String,
        },
        msg: {
            type: String
        }
    },
    {
        timestamps: true
    }
);

const Contactus = mongoose.model("Contactus", contactusSchema);

module.exports = Contactus;












