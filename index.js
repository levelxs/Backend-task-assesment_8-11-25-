const express = require("express");
const app = express();

const HOST = "127.0.0.1";
const PORT = 3000;

// middlewares
app.use(express.static("public/"));

app.use(express.urlencoded({ extended: true }));

// json data parse
app.use(express.json());

var url = require("url");

// import db------------------------
const connection = require("./config/db");
const studentSchema = require("./model/studentSchema");

app.get("/", (req, res) => {
    res.render("Student_form.ejs");
});

// ----------------------------------------
app.post("/saveform", async (req, res) => {
    try {
        const result = new studentSchema(req.body);

        // insert
        await result.save();
        console.log("Data Inserted Successfully");
        console.log("Form data received:", req.body);

        res.redirect("/studentdata");
    } catch (err) {
        console.log("Data Insertion Faild", err);
        res.status(500).send("Data Insertion Faild");
    }
});

//find--------------------------------
app.get("/studentdata", async (req, res) => {
  try {
    const data = await studentSchema.find();

    const obj = { data: data };
    res.render("studentdata.ejs", obj);

    console.log("Data Fetched SUcessfully");
    console.log("Form data received:", req.body);

  } catch (err) {
    console.log("Data Faild to Fetched", err);
  }
});

// delete--------------------------------------

app.get("/delete/:id", async (req, res) => {
  try {
    const id = req.params.id;

    await studentSchema.findByIdAndDelete(id);
    res.redirect("/studentdata");
  } catch (err) {
    res.send("Faild to Deleted", err);
  }
});

// edit------------------------------------------
app.get("/edit/:id", async (req, res) => {
  var id = req.params.id;
  const result = await studentSchema.findById(id);

  const obj = { data: result };

  res.render("edit.ejs", obj);
});

app.post("/updatestudent/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await studentSchema.findByIdAndUpdate(id, req.body);
    res.redirect("/studentdata");
  } catch (err) {
    console.log("Updated Faild");
  }
});

app.listen(PORT, HOST, () => {
    console.log(`Server Is up on http://${HOST}:${PORT}`);
});
