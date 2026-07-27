const { table} = require("console")
const fs = require("fs")

function getcourses(){
const data = fs.readFileSync(
    "./data/courses.json", "utf8"
)
return JSON.parse(data)
}
function getcoursesbyid(id){
    const courses = getcourses()
    return courses.find(course => course.id === id)
}


function showcourses(){
    const courses = getcourses()
    const activecourse = courses.filter(course =>!course.isdeleted)
    console.log("\n=========== Active courses ============");
    console.table(activecourse)
}
function addcourse(title , price , instractuor, category , lessoncount , studentcount , rating)
{
    const courses=getcourses()
    const maxID = courses.length ?Math.max(...courses.map(c=>c.id)) :0
    const newcourse={
        id:maxID+1,
        title ,
        price ,
        instractuor , 
        category , 
        lessoncount , 
        studentcount , 
        rating ,
        isdeleted : false
    }
    courses.push(newcourse)
    savecourses(courses)
    console.log("\n courses added successfully");
}
function updatecourse(id,newprice,new_name){
    const courses=getcourses()
    const update_course=courses.find(c=>c.id===id)
    if(!update_course){
        console.log("course not found");
        return
        
    }

    update_course.price= newprice
    update_course.title=new_name
    savecourses(courses)

}

function showdeletedcourses(){
    const courses = getcourses()
    const deletedcourses = courses.filter(course=>course.isdeleted)
    console.log("\n============= Deleted courses is ==================== ");
    console.table(deletedcourses)
    
}

function deletecourse(id){
    const courses=getcourses()
    const course = courses.find(c=>c.id===id)
    if(!course){
        console.log("course not found") ;
        return
    }
    if(course.isdeleted){
        console.log("course already deleted");
        return
        
    }
    //const filteredcourses = courses.filter(
    //c => c.id!== id)

    
    course.isdeleted = true 
    savecourses(courses)
    console.log("course has been deleted");
    
}
function restorecourse(id){
    const courses=getcourses()
    const course = courses.find(c=>c.id===id)
    if(!course){
        console.log("course not found") ;
        return
    }
    course.isdeleted = false 
    savecourses(courses)
    console.log("course has been restored");

}
function savecourses(course){
    fs.writeFileSync("./data/courses.json", JSON.stringify(course , null , 2))
}

//updatecourse(8 ,6000 , "c++")
//addcourse("python", 1200,"sayed", "programming",15,6,9)
//deletecourse(8)
//restorecourse(8)
showcourses()
//showdeletedcourses()
//showdeletedcourses()



