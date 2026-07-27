const fs = require("fs")
const stream = fs.createReadStream("./data/courses.json")

stream.on("data", chunk=>{
    console.log(chunk);
    
})
stream.on("end", ()=>{
    console.log("finished");
    
})