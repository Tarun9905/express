// const express = require('express')
// const mongoose = require('mongoose')
// const cors = require('cors')

// const app = express()
// const port = 3500

// app.use(express.json())
// app.use(cors())

// mongoose.connect('mongodb+srv://tarunrekandar9905_db_user:qjqa9gg1h5KW7wLU@cluster1.rffke4k.mongodb.net/?appName=Cluster1')
// .then(() => {
//   console.log("MongoDB Connected");
// }).catch((err) => {
//   console.log("DB Error:", err);
// });

// app.listen(port,()=>{
//     console.log(`Server running successfully on port ${port}`)
// })

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const multer = require('multer')

const app = express()
const port = 3500

app.use(express.json())
app.use(cors())

app.use('/uploads', express.static('uploads'));

const CompanyModel = require('./models/Company');

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

mongoose.connect('mongodb+srv://tarunrekandar9905_db_user:qjqa9gg1h5KW7wLU@cluster1.rffke4k.mongodb.net/?appName=Cluster1')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("DB Error:", err));

// POST (with image upload)
app.post('/api/company', upload.single('companyLogo'), async (req, res) => {
  try {
    const newCompany = new CompanyModel({
      companyname: req.body.companyname,
      industrytype: req.body.industrytype,
      location: req.body.location,
      companyUrl: req.body.companyUrl,
      companyDecription: req.body.companyDecription,
      companyEst: req.body.companyEst,
      companyLogo: req.file ? `/uploads/${req.file.filename}` : null
    });

    const savedCompany = await newCompany.save();
    res.status(201).json({ message: "Company added successfully", data: savedCompany });

  } catch (error) {
    res.status(400).json({ message: "Error adding company", error: error.message });
  }
});

// GET all companies
app.get('/get/companydetails', async (req, res) => {
  try {
    const companies = await CompanyModel.find();
    res.status(200).json(companies);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving companies", error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server running successfully on port ${port}`)
});
