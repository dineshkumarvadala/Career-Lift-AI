import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String },

    // Profile Data
    skills: [String],
    experience: [{
        role: String,
        company: String,
        duration: String,
        description: String
    }],
    education: [{
        degree: String,
        school: String,
        year: String,
        percentage: String // Added for 10th/12th marks if needed
    }],
    projects: [{
        title: String,
        description: String,
        link: String
    }],
    certificates: [{
        name: String,
        issuer: String,
        year: String,
        link: String
    }],

    // Saved Data
    savedJobs: [{
        title: String,
        company: String,
        description: String,
        date: { type: Date, default: Date.now },
        analysis: Object // Store the full analysis result
    }]
}, {
    timestamps: true
});

const User = mongoose.model('User', userSchema);
export default User;
