const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());

const FILE = "./data/students.json";

// Home Route
app.get("/", (req, res) => {
    res.send("Student Record API Running");
});

// Get All Students
app.get("/students", (req, res) => {
    const students = JSON.parse(fs.readFileSync(FILE));
    res.json(students);
});


// Add Student via dedicated endpoint
app.post("/students/add", (req, res) => {
    const students = JSON.parse(fs.readFileSync(FILE));

    if (!req.body.name || !req.body.course) {
        return res.status(400).json({
            message: "Student name and course are required"
        });
    }

    const newStudent = {
        id: req.body.id || (students.length ? Math.max(...students.map(s => s.id)) + 1 : 1),
        name: req.body.name,
        course: req.body.course
    };

    students.push(newStudent);

    fs.writeFileSync(FILE, JSON.stringify(students, null, 2));

    res.status(201).json({
        message: "Student Added Successfully",
        student: newStudent
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});