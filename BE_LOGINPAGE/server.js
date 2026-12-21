const express = require('express')
const cors=require("cors")
require('dotenv').config();
const connectdb = require("./config/con_db_fig")
const Registerrouter = require("./routers/Regiter_Routes")
const userrouter = require("./routers/UserRoutes")
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors(
    {
        origin:"https://login-page-with-jwt.vercel.app",
        methods:["GET" ,"POST" , "PUT" , "DELETE"],
        credentials: true
    }
))
connectdb()
 


app.use("/page", Registerrouter)
app.use("/user", userrouter)


app.listen(process.env.PORT, () => {

    console.log(`Server start port ${process.env.PORT}`);


})