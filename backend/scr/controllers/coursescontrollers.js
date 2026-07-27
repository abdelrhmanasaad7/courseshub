const coursemodel=require("../models/coursesmodel") 
 
 
async function getcourses(req, res) {
    try{
    const title = req.query.title;
    const category = req.query.category;
    const sorted = req.query.sort;
    const page = parseInt(req.query.page)||1
    const limit = parseInt(req.query.limit)||20
    const skip = (page-1)*limit
    let filter = {};
    if (req.query.includeDeleted !== 'true') {
        filter.isdeleted = false;
    }

    if (title) {
        filter.title = {
            $regex: title,
            $options: "i"
        };
    }

    if (category) {
        filter.category = category;
    }

    let query = coursemodel.find(filter);

    if (sorted) {
        query = query.sort(sorted);
    }
    query = query.skip(skip).limit(limit)
    const courses = await query;

    res.json(courses)
    
}
 catch(err)   {
        res.status(500).json(err)
    }
}

async function getcoursesbyid(req, res) {
    const course = await coursemodel.findById(req.params.id);

    if (!course) {
        return res.status(404).json({
            message: "course not found"
        });
    }

    res.json(course);
}
 async function addcourse(req,res){
    try{
    const data={...req.body}
    if(req.file){
        data.picture=req.file.filename
    }
    const course=await coursemodel.create(data)
    res.status(201).json(course)}
    catch(err){
        res.status(500).json({
            message:err.message
        })
    }
 }

 async function updatecourse(req,res){
    const course= await coursemodel.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new : true
        }
    )
    if(!course){
        return res.status(404).json(
        {
            
            message :"chosen course not found"
        }
        )
    }
    res.json(course)
 }
 async function deletecourse(req,res){

    const course=await coursemodel.findByIdAndUpdate(req.params.id,
        {
            isdeleted: true
        },
        {
            new : true
        }
    
    )
     if(!course){
        return res.status(404).json(
        {
            
            message :"chosen course not found"
        }
        )
    }
    res.json({
        message:"course deleted successfully"
    })

 }
 module.exports={
    getcourses,getcoursesbyid,addcourse,updatecourse,deletecourse
 }