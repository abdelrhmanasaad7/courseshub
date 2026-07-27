const express = require("express")
const router = express.Router()
const {getcourses , getcoursesbyid , deletecourse , addcourse , updatecourse} = require("../controllers/coursescontrollers")
const auth = require("../middleware/authmiddleware")
const role=require("../middleware/rolemiddleware")
const upload=require("../middleware/uploadsmiddleware")

router.get("/" , getcourses)
router.get("/:id" , getcoursesbyid)
router.post("/",auth,role("admin"),upload.single("picture"),addcourse)
router.put("/:id",auth,role("admin"),updatecourse)
router.delete("/:id",auth,role("admin"),deletecourse)

module.exports= router


