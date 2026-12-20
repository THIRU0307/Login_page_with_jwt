const jwt = require("jsonwebtoken")

const verifytoken =(req , res , nxt)=>{

    try{ 

        // console.log("token validate")
        // nxt()
        const token = req.headers.authorization?.split(" ")[1]

        req.user =jwt.verify(token ,process.env.jwt_secret_key)

        nxt()



    }catch(err){
        console.log(err)
        res.send("token invlidate")

    }

}
module.exports = verifytoken