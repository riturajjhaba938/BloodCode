const mongoose = require('mongoose');

const DonorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    blood_group: {
        type: String,
        enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        required: true,
        index: true
    },
    phone: { type: String, required: true, unique: true },
    location: {
        type: { type: String, default: 'Point' },
        coordinates: [Number] // [longitude, latitude]
    },
    city: { type: String, required: true },
    last_donation_date: { type: Date },
    privacy_flags: {
        do_not_contact: { type: Boolean, default: false },
        hide_phone: { type: Boolean, default: false }
    },
    medical_history: [{
        condition: String,
        date: Date,
        notes: String
    }]
}, { timestamps: true });

DonorSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Donor', DonorSchema);
