const mongoose = require('mongoose');

const CompanySchema = new mongoose.Schema({
    companyname: { type: String, required: true, trim: true },
    companyLogo: { type: String, required: true },  
    industrytype: { type: String, required: true },
    location: { type: String, required: true },
    companyUrl: { type: String, required: true },
    companyEst: { type: Number, required: true },
    companyDecription: { type: String, default: "" }
});

const CompanyModel = mongoose.model('Company', CompanySchema);

module.exports = CompanyModel;
