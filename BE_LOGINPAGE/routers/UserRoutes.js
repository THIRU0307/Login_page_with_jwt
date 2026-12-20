const express = require("express")
const userrouter = express.Router()
const handlegetuser = require("../controller/Usercontroller")
const verifytoken = require("../Middleware/Tokenvalidate")


userrouter.get("/profile",verifytoken, handlegetuser)



module.exports =userrouter