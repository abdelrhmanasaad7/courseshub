//const http = require("http")
require("dotenv").config()
const express = require("express")
// const fs = require("fs")
const app = express()
const course_routes = require("./scr/routes/courseroutes")
const auth_routes=require("./scr/routes/authroutes")
const connectdb=require("./scr/config/database")
const cors = require("cors")

app.use(cors());
app.use((req, res, next) => {
    console.log(`[BACKEND] ${req.method} ${req.url}`);
    next();
});
app.use(express.json())
connectdb()
app.use("/Uploads",express.static("Uploads"))
app.use("/courses",  course_routes)
app.use("/auth",auth_routes)
app.listen(process.env.PORT,()=>{
    console.log(`server runinng on port ${process.env.PORT}`);
    
})

// function getcourses(){
// const data = fs.readFileSync(
//     "./data/courses.json", "utf8"
// )
// return JSON.parse(data)
// }
// function getcoursesbyid(id){
//     const courses = getcourses()
//     return courses.find(course => course.id === id)
// }
// function addcourse(coursedata)
// {
//     const courses=getcourses()
//     const maxID = courses.length ?Math.max(...courses.map(c=>c.id)) :0
//     const newcourse={
//         id:maxID+1,
//         ...coursedata
//     }
//     courses.push(newcourse)
//     savecourses(courses)
//     console.log("\n courses added successfully");
//     return newcourse
// }
// function updatecourse(id,updateddata){
//     const courses=getcourses()
//     const update_course=courses.find(c=>c.id===id)
//     if(!update_course){
//         console.log("course not found");
//         return null
        
//     }

//     Object.assign(update_course,updateddata)
//     savecourses(courses)
//     console.log("course updated");
//     return update_course
    

// }
// function deletecourse(id){
//     const courses=getcourses()
//     const course = courses.find(c=>c.id===id)
//     if(!course){
//         console.log("course not found") ;
//         return null
//     }
//     course.isdeleted = true 
//     savecourses(courses)
//         console.log("course already deleted");
//         return course
        
//     }
// function savecourses(course){
//     fs.writeFileSync("./data/courses.json", JSON.stringify(course , null , 2))
// }
// app.use(express.json())
// app.get("/",(req,res) =>{
//     res.send("welocme to our courses")
// }
// )
// app.get("/courses",(req,res) =>{
//     res.json(getcourses())
// }
// )
// app.get("/courses/:id",(req,res) =>{
//     const id = parseInt(req.params.id)
//     const course = getcoursesbyid(id)
//     if(!course) {
//         return res.status(404).json({
//             message : "course not found"
//         })
//     }
//     res.json(course)
// }
// )
// app.post("/courses" , (req,res)=>{
//     const course = addcourse(req.body)
//     res.status(201).json(course)
// })

// app.put("/courses/:id" , (req,res)=>{
//     const id = parseInt(req.params.id)
//     const course= updatecourse(id,req.body)
//     if(!course) {
//         return res.status(404).json({
//             message : "course not found"
//         })
//     }
//     res.json(course)

// })
// app.delete("/courses/:id",(req,res)=>{
//     const id = parseInt(req.params.id)
//     const course=deletecourse(id)
//     if(!course) {
//         return res.status(404).json({
//             message : "course not found"
//         })
//     }
//     res.json(
//         {
//         message :"course deleted successfully"
//         }
// )
// })



// app.listen(3000 ,()=>{
//     console.log("server runinng");
    
// });