
const Entry = require('../models/Entry');

exports.getAnonymizedEntries = async (req, res) => {
    try {
        const entries = await Entry.find().select('-studentId -__v');
        res.json(entries);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

