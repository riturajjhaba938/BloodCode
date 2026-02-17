const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password_hash: { type: String, required: true },
    role: {
        type: String,
        enum: ['Admin', 'Manager', 'Helpline', 'Volunteer'],
        default: 'Volunteer',
        required: true
    },
    phone: { type: String, required: true },
    assigned_city: { type: String },
    status: { type: String, enum: ['Active', 'Suspended'], default: 'Active' },
    last_login: { type: Date },
}, { timestamps: true });

// Match user entered password to hashed password in database
UserSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password_hash);
};

// Encrypt password using bcrypt
UserSchema.pre('save', async function (next) {
    if (!this.isModified('password_hash')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password_hash = await bcrypt.hash(this.password_hash, salt);
});

module.exports = mongoose.model('User', UserSchema);
