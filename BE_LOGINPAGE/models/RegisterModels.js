const mongoose = require("mongoose")




const RegisterSchema = new mongoose.Schema(
    {
        name:{
            type :String,
            required :true,
            trim :true
        },
        phone:{
            type: String,
            required:true,
            unique : true
        },
        email:{
            type : String,
            required : true ,
            lowercase : true
        },
        password:{
            type : String,
            required: true
        }

    },
    {
        timestamps:true
    }

)


const Register = mongoose.model("Register" ,  RegisterSchema)

module.exports = Register

