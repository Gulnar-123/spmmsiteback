var Course = require("../models/course")
var multer = require("multer")
var parser = require("body-parser")
const upload = multer({ dest: 'tmp' });
const fs = require("fs");
const path = require("path");

const addcourse = async (req, res) => {

    try {

        // Check whether image is uploaded
        if (!req.file) {
            return res.status(400).send({
                message: "Please upload course image"
            });
        }

        const { name, duration, fees, syllabus } = req.body;

        // Validate required fields
        if (!name || !duration || !fees || !syllabus) {
            return res.status(400).send({
                message: "All fields are required"
            });
        }

        // Create image directory
        const uploadDir = path.join(__dirname, "public");

        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        // Move uploaded image
        const imageName = Date.now() + "-" + req.file.originalname;

        const destination = path.join(uploadDir, imageName);

        fs.renameSync(req.file.path, destination);

        // Save course using Mongoose create()
        const result = await Course.create({

            name: name,
            duration: duration,
            fees: Number(fees),
            syllabus: syllabus,
            image: imageName

        });

        // Success response
        res.status(201).send({

            message: "Course Uploaded Successfully",
            course: result

        });

    }
    catch (err) {

        console.log(err);

        res.status(500).send({

            message: "Problem occurred: " + err.message

        });

    }

};
const allcourses = async (req, res) => {
    try {
        const courses = await Course.find({})
            .sort({ createdAt: -1 });
        res.status(200).send({ courses: courses })
    }
    catch (err) {
        res.status(400).send({
            message: "Problem occured " + err
        })
    }
}
const searchcourse = async (req, res) => {
    try {
        var courses = await Course.find({ name: req.params.name })
        res.status(200).send({ message: "Course Found Successfully", courses: courses })
    }
    catch (err) {
        res.status(400).send({
            message: "Problem occured " + err
        })
    }
}
const deletecourse = async (req, res) => {

    try {

        const result = await Course.findByIdAndDelete(req.params.id);

        if (!result) {
            return res.status(404).send({
                message: "Course not found"
            });
        }

        res.status(200).send({
            message: "Course Deleted Successfully"
        });

    }
    catch (err) {

        res.status(500).send({
            message: err.message
        });

    }

};
const updatecourse = async function (req, res) {
    try {
        if (req.file) {
            fs.readFile(req.file.path, function (err, data) {
                fs.writeFile(__dirname + "/public/" + req.file.originalname, data, async function (err) {

                    if (err)
                        res.send("FIle not Uploaded")
                    else {
                        var result = await Course.updateOne({ name: req.params.name }, { duration: req.body.duration, fees: req.body.fees, syllabus: req.body.syllabus, image: req.file.originalname })
                        res.status(200).send({ message: "Course Updated Successfully" })
                    }
                })

            })
        }
    }
    catch (err) {
        res.status(400).send({
            message: "Problem occured " + err
        })
    }

}

module.exports = {
    addcourse,
    allcourses,
    searchcourse,
    deletecourse,
    updatecourse
};