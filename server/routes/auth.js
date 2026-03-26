const express = require("express");
const router = express.Router();
const {Login,Register} = require("../controller/auth");
const authMiddleware = require("../middleware/auth");

router.get("/me",authMiddleware,(req,res)=>{
    res.json(req.userData);
})

router.post("/login",Login);
router.post("/register",Register);

module.exports = router;
