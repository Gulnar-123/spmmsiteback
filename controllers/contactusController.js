var Contactus = require("../models/contactus")

const addcontactus = async function (req, res) {
    try {
        var result = await Contactus.insertOne({ name: req.body.name, email: req.body.email, contactno: req.body.contactno, msg: req.body.msg })
        res.status(201).send({ message: "Contacted Successful" })

    }
    catch (err) {
        res.status(400).send({
            message: "Problem occured " + err
        })
    }

}
const allcontactus = async (req, res) => {
    try {
        var contacts = await Contactus.find({})
        res.status(200).send({ contacts: contacts })
    }
    catch (err) {
        res.status(400).send({
            message: "Problem occured " + err
        })
    }
}
const deletecontact = async (req, res) => {
    try {
        var contacts = await Contactus.deleteOne({ email: req.params.email })
        res.status(204).send({ message: "Contact Deleted Successfully" })
    }
    catch (err) {
        res.status(400).send({
            message: "Problem occured " + err
        })
    }
}
module.exports = {
    addcontactus,
    allcontactus,
    deletecontact,

};