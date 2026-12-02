var Admission = require("../models/admission")

const addadmission = async function (req, res) {
    try {
        var result = await Admission.insertOne({ studentname: req.body.studentname, email: req.body.email, coursename: req.body.coursename, collegename: req.body.collegename })
        res.status(201).send({ message: "Admission Successful" })

    }
    catch (err) {
        res.status(400).send({
            message: "Problem occured " + err
        })
    }

}
const alladmissions = async (req, res) => {
    try {
        const admissions = await Admission.find({})
            .sort({ createdAt: -1 });
        res.status(200).send({ admissions: admissions })
    }
    catch (err) {
        res.status(400).send({
            message: "Problem occured " + err
        })
    }
}
const searchadmission = async (req, res) => {
    try {
        var admissions = await Admission.find({ email: req.params.email })
        res.status(200).send({ message: "Student Found Successfully", admissions: admissions })
    }
    catch (err) {
        res.status(400).send({
            message: "Problem occured " + err
        })
    }
}
const deleteadmission = async (req, res) => {
    try {
        var admissions = await Admission.deleteOne({ email: req.params.email })
        res.status(204).send({ message: "Admission Cancelled Successfully" })
    }
    catch (err) {
        res.status(400).send({
            message: "Problem occured " + err
        })
    }
}
const updateadmission = async function (req, res) {
    try {
        var result = await Admission.updateOne({ email: req.params.email }, { studentname: req.body.stduentname, coursename: req.body.coursename, collegename: req.body.collegename })
        res.status(200).send({ message: "Admission Updated Successfully" })
    }
    catch (err) {
        res.status(400).send({
            message: "Problem occured " + err
        })
    }

}

module.exports = {
    addadmission,
    alladmissions,
    searchadmission,
    deleteadmission,
    updateadmission
};