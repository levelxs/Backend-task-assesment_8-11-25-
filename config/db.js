const mongoose = require('mongoose')
const connection = async () => {

    try {

        await mongoose.connect('mongodb://localhost:27017/Student_Data')
        console.log('DB Connection Done')
        console.log(mongoose.connection.readyState)

    } catch (err) {

        console.log('DB Connection Faild')
        console.log(mongoose.connection.readyState)

    }
}

connection()

module.exports = { connection }