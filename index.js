const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
const dotenv=require("dotenv")

// this is for communicate from frontend to backend using node.js and express and mongodb

dotenv.config()  // this is getting mongodb url

const app=express()  // this is helping for creating API

app.use(cors())    // this app.use is middleware If any error in frontend then don't send data to mongodb  and If any error in backend then don't send data to frontend
                   // this cors is converting from json data to Js object and from Js object to json data
app.use(express.json()) // this is checking express.js is properliy connect the API or not 

const PORT=process.env.PORT || 3001  // this is port number

mongoose.connect(process.env.mongoDB_URL)
.then(()=>{                                      // this is connecting to database in mongodb
     console.log("MongoDB is connecting...")
})

const doctorSchema=new mongoose.Schema({
    name:String,
    specialization:String,                     // this is creating schema for Doctor
    experience:String,
    location:String,
    url:String,
    status:String
})

const doctorList=mongoose.model("doctorlist",doctorSchema)  // this is creating collection for doctor in mongodb


app.get("/getdoctors",async(req,res)=>{
    const result=await doctorList.find()     // this is getting doctor data from mongodb and send data to frontend
    res.json(result)
})

app.get("/getonedoctor/:id",async(req,res)=>{
   const result=await doctorList.findById(req.params.id)  // this is getting  one doctor from mongodb and send data to frontend
   res.json(result)
})

app.put("/doctordata/:id",async(req,res)=>{
    const result= await doctorList.findByIdAndUpdate(req.params.id,req.body) // this is updating doctor status in mongodb
    res.json(result)
})

const patientSchema=new mongoose.Schema({
    name:String,
    email:String,
    date:String,                         // this is creating schema for patient
    doctorid:String
})

const patientlist=mongoose.model("patientlist",patientSchema)  // this is creating collection for patient in mongodb

app.post("/patientdata",async(req,res)=>{
    const d= new patientlist(req.body)      // this is creating patient data in mongodb
    const result=await d.save()
    res.json(result)
})

app.get("/getpatient",async(req,res)=>{
    const result=await patientlist.find()   // this is getting patient data from mongodb and send to frontend
    res.json(result)
})

app.put("/patientedit/:id",async(req,res)=>{
    await patientlist.findByIdAndUpdate(req.params.id,req.body)  // this is updating patient data in mongodb
    const result=await patientlist.find()
    res.json(result)
})

app.delete("/patientdelete/:id",async(req,res)=>{               
    await patientlist.findByIdAndDelete(req.params.id)      // this is deleting patient data in mongodb and remaining data send to frontend
    const result=await patientlist.find()
    res.json(result)
})

app.listen(PORT,()=>{
    console.log("Server is running...")      // this is connecting for server
})
