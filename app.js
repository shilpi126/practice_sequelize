const express = require("express");
const db = require("./utils/db.connection");
const userRouter = require("./router/userRouter");
const busRouter = require("./router/busesRouter");


const app = express();
app.use(express.json());

app.get("/",(req,res)=>{
console.log("Hello world");

})


app.use("/user", userRouter);
app.use("/buses", busRouter);




db.sync({force:false}).then(()=>{
app.listen(3000,()=>{
    console.log("Server is running...")
});

}).catch((err)=>{
    console.log(err);
})




