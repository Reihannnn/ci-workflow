const express = require("express")
const emailValidator = require("./utils/emailValidator")

const app = express()
const port = 3001

app.get("/" , (req,res) => {
  res.send("hello wordl")
})


app.listen(port, ()=>{
  console.log(`program run in localhost:${port}`)
})