const mongoose = require('mongoose');

const RequestSchema = new mongoose.Schema({
    requester_name: { type: String, required: true },
    requester_phone: { type: String, required: true },
    patient_name: { type: String, required: true },
    blood_group_required: {
        type: String,
        enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        required: true
    },
    units_needed: { type: Number, required: true, min: 1 },
    hospital_name: { type: String, required: true },
    location: {
        type: { type: String, default: 'Point' },
        coordinates: [Number]
    },
    status: {
        type: String,
        enum: ['Pending', 'Assigned', 'In-Progress', 'Fulfilled', 'Cancelled', 'Escalated'],
        default: 'Pending',
        index: true
    },
    priority: { type: String, enum: ['Normal', 'Critical'], default: 'Normal' },
    assigned_volunteer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    managed_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    escalation_level: { type: Number, default: 0 },
    fulfilled_date: { type: Date }
}, { timestamps: true });

RequestSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Request', RequestSchema);
