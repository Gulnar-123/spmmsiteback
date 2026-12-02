const express = require("express");
var multer = require("multer")
var upload = multer({ dest: 'tmp' })
const router = express.Router();
const {
    addcourse,
    allcourses,
    searchcourse,
    deletecourse,
    updatecourse
} = require("../controllers/courseController");

// POST /api/courses
router.post("/", upload.single('file'), addcourse)

//GET /api/courses
router.get("/", allcourses)


//GET /api/courses/:name
router.get("/:name", searchcourse)

//DELETE /api/courses/:name
router.delete("/:id", deletecourse);

//PUT /api/courses/:name
router.put("/:name", upload.single('file'), updatecourse)

module.exports = router;