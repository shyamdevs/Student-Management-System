express = require("express")
app = express()

app.listen(8080, () => {
    console.log("server start at 8080")
})



app.set("view engine", "ejs")

app.use(express.static(__dirname + "/public"))




// pages 

app.get("/", (req, res) => {
    res.render("navbar")
})
app.get("/dashboard", (req, res) => {
    res.render("Dashboard")
})


app.get("/addcourse", (req, res) => {
    res.render("Addcourse")
})

app.get("/addstudent", (req, res) => {
    res.render("Addstudents")
})

app.get("/students", (req, res) => {
    res.render("Students")
})

app.get("/reports", (req, res) => {
    res.render("Reports")
})

app.get("/updatedata", (req, res) => {
    res.render("updatedata")
})

app.get("/updatecourse", (req, res) => {
    res.render("updatecourse")
})


// using api 
const bodyParser = require("body-parser")
const { MongoClient } = require("mongodb")
app.use(bodyParser.json())
app.use(bodyParser.urlencoded())

let mongourl = new MongoClient("mongodb+srv://shyam:SVzwFPEpTBoL6bKw@cluster0.i3koajm.mongodb.net/")

async function connectdatabase() {
    let a = await mongourl.connect()
    console.log("mongo db connected ");
    let b = await a.db("StudentManagement")
    let c = await b.collection("courses")
    let result = await c.find().toArray()
    //  console.log(result)
}
// connectdatabase()


// course =>
app.post("/coursename", async (req, res) => {
    let a = await mongourl.connect()
    let b = await a.db("StudentManagement")
    let c = await b.collection("courses")
    let result = await c.insertOne(req.body).then(() => {
        res.redirect("/reports")
    })

})


app.get("/coursedata", async (req, res) => {
    let a = await mongourl.connect()
    let b = await a.db("StudentManagement")
    let c = await b.collection("courses")
    let result = await c.find().toArray()
    res.json(result)

})


// Students =.>


app.post("/allstudent", async (req, res) => {
    let a = await mongourl.connect()
    let b = await a.db("StudentManagement")
    let c = await b.collection("students")
    let result = await c.insertOne(req.body).then(() => {
        res.redirect("/students")
    })

})

app.get("/studentsdata", async (req, res) => {
    let a = await mongourl.connect()
    let b = await a.db("StudentManagement")
    let c = await b.collection("students")
    let result = await c.find().toArray()
    res.json(result)

})



//Update student  method =>


app.post("/update", async (req, res) => {
    let a = await mongourl.connect()
    let b = await a.db("StudentManagement")
    let c = await b.collection("students")
    let result = await c.findOneAndUpdate({ "email": req.body.email }, { $set: { "fullname": req.body.fullname, "number": req.body.number,"email":req.body.email ,"dob":req.body.dob  ,"gender" : req.body.gender,"address": req.body.address, "course":req.body.course, "startDate":req.body.startDate , "endDate":req.body.endDate}}).then(()=>{
         res.redirect("/students")
    })
})

app.get("/updatedata", async (req, res) => {
    let email = req.query.email;

    let a = await mongourl.connect();
    let b = await a.db("StudentManagement");
    let c = await b.collection("students");
    let student = await c.findOne({ email: email });
    res.render("updatedata", { student: student });
});

// update course data 


app.post("/updatecourse", async (req, res) => {
  let a = await mongourl.connect();
  let b = await a.db("StudentManagement");
  let c = await b.collection("courses");

  await c.findOneAndUpdate(
    { coursecode: req.body.oldcoursecode },
    {
      $set: {
        coursecode: req.body.coursecode,
        coursename: req.body.coursename,
        duration: req.body.duration,
        Description: req.body.Description
      }
    }
  );

  res.redirect("/reports");
});

app.get("/updatecoursedata", async (req, res) => {
    let email = req.query.email;

    let a = await mongourl.connect();
    let b = await a.db("StudentManagement");
    let c = await b.collection("courses");
    let student = await c.findOne({ coursename });
    res.render("updatecourse", { course: course });
});




// delete student data  method =>

app.post("/delete", async (req, res) => {
    let a = await mongourl.connect()
    let b = await a.db("StudentManagement")
    let c = await b.collection("students")
    let result = await c.deleteOne({ email: removedata }).then(() => {
        res.redirect("/students")
    })

})



app.get("/deletedata", async (req, res) => {
    let email = req.query.email;

    let a = await mongourl.connect();
    let b = await a.db("StudentManagement");
    let c = await b.collection("students");
    let student = await c.deleteOne({ email: email });

});

//  delete cousres data 


app.post("/deletecourse", async (req, res) => {
    let a = await mongourl.connect()
    let b = await a.db("StudentManagement")
    let c = await b.collection("courses")
    let result = await c.deleteOne({ coursecode: removedata }).then(() => {
        res.redirect("/reports")
    })

})



app.get("/deletecoursedata", async (req, res) => {
  let coursecode = req.query.coursecode;

  let a = await mongourl.connect();
  let b = await a.db("StudentManagement");
  let c = await b.collection("courses");

  await c.deleteOne({ coursecode: coursecode });

  res.redirect("/reports");
});