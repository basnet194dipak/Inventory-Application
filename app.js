import express from "express";

let app = express()

const PORT = process.env.PORT || 3000

app.get("/", (req, res)=>{
    res.send("Hello World")
})


app.listen(PORT, (error)=>{
    if (error)
    {
        console.log("Error occured")
    }

    else{
        console.log(`The app is running on port ${PORT}`)
    }
})