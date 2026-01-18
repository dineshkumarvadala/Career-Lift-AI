import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// --- MOCK AI LOGIC (Moved from Frontend) ---
const analyzeJobDescription = (text) => {
    const commonSkills = ['React', 'Node.js', 'MongoDB', 'Express', 'Python', 'Java', 'Docker', 'AWS', 'TypeScript', 'Redux', 'GraphQL', 'SQL', 'Git', 'REST API', 'System Design'];
    const foundSkills = commonSkills.filter(skill =>
        text.toLowerCase().includes(skill.toLowerCase())
    );

    return {
        skills: foundSkills,
        experienceLevel: text.toLowerCase().includes('senior') ? 'Senior' : 'Mid/Entry',
    };
};

// @route   POST /api/analyze
// @desc    Analyze a JD
router.post('/analyze', async (req, res) => {
    const { jobDescription } = req.body;

    if (!jobDescription) {
        return res.status(400).json({ message: 'Job description is required' });
    }

    // Simulate AI Latency
    setTimeout(() => {
        const parsed = analyzeJobDescription(jobDescription);
        res.json({
            success: true,
            parsed,
            message: "Analysis successful"
        });
    }, 1000);
    // In a real app involving async AI calls, we wouldn't use setTimeout here, 
    // but this mimics the previous frontend behavior.
});

// @route   POST /api/user/profile
// @desc    Create or Update User Profile
router.post('/user/profile', async (req, res) => {
    const { email, ...updateData } = req.body;

    try {
        let user = await User.findOne({ email });

        if (user) {
            user = await User.findOneAndUpdate({ email }, updateData, { new: true });
        } else {
            user = await User.create({ email, ...updateData });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/user/profile/:email
// @desc    Get User Profile
router.get('/user/profile/:email', async (req, res) => {
    try {
        const user = await User.findOne({ email: req.params.email });
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
