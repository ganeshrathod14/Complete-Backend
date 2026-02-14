const express = ('express')

const app = express()

app.get("/",(req,res) => {
    res.send("Home Page Loaded ")
})

app.get("/About",(req,res)=>{
    res.send("About Page")
})

app.listen(3000)