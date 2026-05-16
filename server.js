const express = require("express");
const app = express();

app.use(express.json());

let students = [];

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.get("/students", (req, res) => {
    res.json(students);
});

app.post("/students", (req, res) => {
    const student = req.body;
    students.push(student);

    res.json({
        message: "Student added successfully",
        data: students
    });
});
app.put("/students/:id", (req, res) => {

    const id = req.params.id;

    students[id] = req.body;

    res.json({
        message: "Student updated",
        data: students
    });

});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});