const mongoose = require('mongoose')
const studentSchema = new mongoose.Schema({

    fullName: String,
    email: String,
    mobile: String,
    college: String


})
module.exports = mongoose.model('students', studentSchema)