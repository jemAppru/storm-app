const express = require("express");
const app = express();
const importData  = require("./data.json")
let port = process.env.PORT || 3001;

app.get("/",(req,res)=>{

    res.send("HELLO WORLDS")
});
app.get("/trigger",(req,res)=>{
    res.send(importData)
})
app.listen(port,()=>{
    console.log(`Server is running on port http://localhost:${port}`);
})