const express = require("express")
const { register, login, getMe } = require("../controllers/authcontroller")
const auth = require("../middleware/authmiddleware")
const router = express.Router()

router.post("/register", register)
router.post("/login", login)
router.get("/me", auth, getMe)

module.exports = router