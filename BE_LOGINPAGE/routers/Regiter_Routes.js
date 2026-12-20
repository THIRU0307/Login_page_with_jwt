const express = require("express")
const Registerrouter = express.Router()


const {Registerstud ,handlelogin} = require("../controller/Register_controller")


Registerrouter.post("/register", Registerstud)
Registerrouter.post("/login",handlelogin )


module.exports = Registerrouter 