const Register = require("../models/RegisterModels")



const handlegetuser = async (req, res) => {


    try {

        console.log(req.user.id)
        const user_id = req.user.id

        let users = await Register.findById(user_id).select("_id name email");

        res.send({
            message: "get the user details",
            id: users._id,
            name: users.name,
            email: users.email
        })

    } catch (err) {

        res.send(err)
    }


}

module.exports = handlegetuser