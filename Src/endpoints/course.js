const courseModel = require("../models/course");
const express = require('express')

const app = express.Router()
app.get("/courses", async (req, res) => {
const courses = await courseModel.find()
return res.json (courses)

})

app.post('/add-courses', async(req,res) =>{
  const {title,description,duration,price,tutor} = express.req.body

  const newCourse = new courseModel({
    title,description,duration,price,tutor
  })

  await newCourse.save()
  return res.json(
    {
      newCourse
    }
  )
  
})

app.get('/add-courses/:course_id',async (req,res)=>{
  const courseId = req.params?.course_id
   if(!courseId) return res.status(404).json({
    message : 'Invalid '

  })
  const course = await courseModel.findById(courseId)
  if(!course) return res.status(404).json({
    message : 'course not found'

  })
  return res.json(course)
})
module.exports = app