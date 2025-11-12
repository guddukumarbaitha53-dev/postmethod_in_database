const express = require('express');
const app = express();
const db = require('./db');
app.use(express.json());

app.post('/NewEmployee', (req, res) => {
    const { name, email,password } = req.body;
    if(!name || !email || !password){
        return res.status(400).json({
            message:"please provide name,email and password"
        });
    }
    const sql = "insert into employee(name,email,password)values(?,?,?)";
    db.query(sql, [name, email,password], (error, result) => {
        if (error) {
            res.status(500).json({ message: "database insertion failed"+error });
        }

        res.status(201).json({ message: "new employee added successfully" });

    });

});


app.listen(3000, () => {
    console.log("server is running on port:3000.......");
});
