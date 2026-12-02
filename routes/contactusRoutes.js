const express = require("express");

const router = express.Router();
const {
    addcontactus,
    allcontactus,
    deletecontact,
} = require("../controllers/contactusController");

// POST /api/contacts
router.post("/", addcontactus)

//GET /api/contacts
router.get("/", allcontactus)



//DELETE /api/contacts/:email
router.delete("/:email", deletecontact)


module.exports = router;