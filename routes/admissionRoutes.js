const express = require("express");

const router = express.Router();
const {
    addadmission,
    alladmissions,
    searchadmission,
    deleteadmission,
    updateadmission
} = require("../controllers/admissionController");

// POST /api/admissions
router.post("/", addadmission)

//GET /api/admissions
router.get("/", alladmissions)


//GET /api/admissions/:name
router.get("/:email", searchadmission)

//DELETE /api/admissions/:name
router.delete("/:email", deleteadmission)

//PUT /api/admissions/:name
router.put("/:email", updateadmission)

module.exports = router;