var Feedback = require("../models/feedback")

const addfeedback = async (req, res) => {

    try {

        const { studentname, email, message } = req.body;

        if (!studentname || !email || !message) {

            return res.status(400).send({
                message: "All fields are required"
            });

        }

        const result = await Feedback.create({
            studentname,
            email,
            message
        });

        res.status(201).send({
            message: "Feedback Submitted Successfully",
            feedback: result
        });

    }
    catch (err) {

        if (err.code === 11000) {

            return res.status(409).send({
                message: "Feedback has already been submitted using this email."
            });

        }

        res.status(500).send({
            message: "Problem occurred: " + err.message
        });

    }

};

const allfeedbacks = async (req, res) => {
    try {
        const feedbacks = await Feedback.find({})
            .sort({ createdAt: -1 });
        res.status(200).send({ feedbacks: feedbacks })
    }
    catch (err) {
        res.status(400).send({
            message: "Problem occured " + err
        })
    }
}
const deletefeedback = async (req, res) => {
    try {
        var feedbacks = await Feedback.deleteOne({ email: req.params.email })
        res.status(204).send({ message: "Feedback Deleted Successfully" })
    }
    catch (err) {
        res.status(400).send({
            message: "Problem occured " + err
        })
    }
}
module.exports = {
    addfeedback,
    allfeedbacks,
    deletefeedback,

};