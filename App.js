const express = require('express');
const app = express();
const db = require('./db');
app.use(express.json());

app.post('/newTeacher', (req, res) => {
    const { name, email } = req.body;
    if(!name || !email){
        return res.status(400).json({
            message:"please provide name and email"
        });
    }
    const sql = "insert into teachers(name,email)values(?,?)";
    db.query(sql, [name, email], (error, result) => {
        if (error) {
            res.status(500).json({ message: "database insertion failed" });
        }

        res.status(201).json({ message: "new teacher added successfully" });

    });

});


app.listen(4000, () => {
    console.log("server is running on port:4000.......");
});

