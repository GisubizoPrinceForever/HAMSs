import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use (cors());
app.use (bodyParser.json());

app.post('/school',(req,res)=>{
    const {name,email,password} = req.body;

    const sql = "INSERT INTO school(name,email,password) VALUE(?,?,?)";
    db.query(sql,[name,email,password],(err,result)=>{
        if(err) return res.json(err);
        res.json(result);
    })
})

app.listen(5000,()=>{
    console.log('server is running on port 5000');
});