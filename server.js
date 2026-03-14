const express = require("express");
const multer = require("multer");
const cors = require("cors");

const app = express();
app.use(cors());

const storage = multer.diskStorage({
 destination: "../upload",
 filename: (req,file,cb)=>{
   cb(null, Date.now() + "-" + file.originalname);
 }
});

const upload = multer({storage:storage});

app.post("/upload", upload.single("image"), (req,res)=>{
    res.json({message:"Image uploaded successfully"});
});

app.listen(3000, ()=>{
 console.log("Server running on port 3000");
});