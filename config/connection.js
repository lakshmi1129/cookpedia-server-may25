const mongoose = require("mongoose")

const connectionString = process.env.CONNECTIONSTRING

mongoose.connect(connectionString).then((res)=>{
    console.log("MongoDb Connected successfully...");
    
}).catch(err=>{
    console.log("MongoDb Connection Failed....");
    console.log(err);
    
})