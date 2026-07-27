const mongoose =require("mongoose")

const courseschema=new mongoose.Schema({
    title:{
        type : String,
        required : true
    },
    price :{
        type: Number ,
        required : true
    },
    instructor:{
        type: String ,
        required : true
    },
    category:{
        type: String ,
        required : true
    },
    lessoncount:{
        type: Number ,
        required : true
    },
    studentcount:{
        type: Number ,
        required : true
    },
    rating:{
        type: Number ,
        required : true
    },
    picture:{
        type: String,
        default:""
    },
    isdeleted:{
        type: Boolean ,
        default:false
    },

},
{
    timestamps:true
}
)
module.exports=mongoose.model("course",courseschema)