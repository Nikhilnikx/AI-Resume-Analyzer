import Job from "../models/Job.js";


// Create job
export async function createJob(req, res) {
  try {
    const {
      title,
      company,
      location,
      description,
      requiredSkills
    } = req.body;


    if (!title || !company || !description) {
      return res.status(400).json({
        message: "title, company and description are required"
      });
    }


    const job = await Job.create({
      title,
      company,
      location,
      description,
      requiredSkills: requiredSkills || [],
      postedBy: req.userId
    });


    res.status(201).json(job);

  } catch (err) {

    res.status(500).json({
      message:"Failed to create job",
      error:err.message
    });

  }
}



// Fetch jobs
export async function fetchJobs(req,res){

try {

const jobs = [
{
title:"Python Developer",
company:"Infosys",
location:"Bangalore",
description:
"Python Flask Django SQL AWS REST API developer",
requiredSkills:[
"python",
"flask",
"django",
"sql",
"aws"
]
},

{
title:"Backend Developer",
company:"TCS",
location:"Hyderabad",
description:
"Node.js Express MongoDB REST API developer",
requiredSkills:[
"node.js",
"express",
"mongodb"
]
},

{
title:"Machine Learning Engineer",
company:"Wipro",
location:"Pune",
description:
"Python Machine Learning TensorFlow Data Science",
requiredSkills:[
"python",
"machine learning",
"tensorflow"
]
}

];


const savedJobs = await Job.insertMany(jobs);


res.json({
message:"Jobs imported successfully",
count:savedJobs.length,
jobs:savedJobs
});


}
catch(error){

console.error(error);

res.status(500).json({
message:"Job import failed",
error:error.message
});

}

}



// List jobs
export async function listJobs(req,res){

const jobs = await Job.find()
.sort({createdAt:-1});

res.json(jobs);

}



// Get job
export async function getJob(req,res){

const job = await Job.findById(req.params.id);

if(!job){
return res.status(404).json({
message:"Job not found"
});
}

res.json(job);

}



// Delete job
export async function deleteJob(req,res){

const job = await Job.findOneAndDelete({
_id:req.params.id,
postedBy:req.userId
});


if(!job){
return res.status(404).json({
message:"Job not found"
});
}


res.json({
message:"Job deleted"
});

}
