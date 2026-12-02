const express = require("express");

const router = express.Router();
const {
    addfeedback,
    allfeedbacks,
    deletefeedback,
} = require("../controllers/feedbackController");

// POST /api/feedbacks
router.post("/", addfeedback)

//GET /api/feedbacks
router.get("/", allfeedbacks)



//DELETE /api/feedbacks/:email
router.delete("/:email", deletefeedback)


module.exports = router;