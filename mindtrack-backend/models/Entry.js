
const mongoose = require('mongoose');

const entrySchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
    date: { type: Date, default: Date.now },
    studyHours: Number,
    breakTime: Number,
    sleep: Number,
    stressLevel: Number,
    focus: Number,
    reflection: String
});

module.exports = mongoose.model('Entry', entrySchema);

