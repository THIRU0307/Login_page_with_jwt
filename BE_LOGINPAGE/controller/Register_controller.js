const Register = require("../models/RegisterModels")
const bcrypt = require('bcrypt')
const jwt = require("jsonwebtoken")


const Registerstud = async (req, res) => {
    try {
        const data = req.body
        console.log("data called")
        console.log(data)
        data.password = await bcrypt.hash(data.password, 10)
        const reg = new Register(data)
        const result = await reg.save()

        res.status(200).json({
            message: " register successfully",
            data: result
        })
    } catch (err) {
        res.send(err)
    }
}

const handlelogin = async (req, res) => {
    try {
        let data = req.body
        console.log("data called")
        console.log(data)
     
        const user = await Register.findOne({ "email": data.email })

        const ismatch = await bcrypt.compare(data.password, user.password)

        if (ismatch) {
            const token = await jwt.sign(
                { id: user._id }, process.env.jwt_secret_key, { expiresIn: "1h" })
            return res.send({
                message: "login succefully",
                login: true,
                token: token
            })
        }
        else {
            return res.send({
                message: "login failed",
                login: false,
                token: null
            })
        }

    } catch (err) {
        res.send(err)
    }
}

module.exports = { Registerstud, handlelogin }
