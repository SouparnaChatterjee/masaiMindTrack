
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String, // hashed later
    optInMentor: { type: Boolean, default: false }
});

module.exports = mongoose.model('Student', studentSchema);

