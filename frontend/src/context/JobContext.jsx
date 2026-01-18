import React, { createContext, useContext, useState, useEffect } from 'react';

const JobContext = createContext();

export const useJobContext = () => {
    return useContext(JobContext);
};

export const JobProvider = ({ children }) => {
    const API_URL = 'http://localhost:5000/api';

    const [userProfile, setUserProfile] = useState({
        name: 'Alex Johnson',
        email: 'alex.johnson@example.com',
        phone: '+1 (555) 123-4567',
        skills: ['JavaScript', 'React', 'HTML', 'CSS', 'Node.js'],
        experience: [],
        education: []
    });

    const [jobDescription, setJobDescription] = useState({
        rawText: '',
        parsed: { skills: [], tools: [], experienceLevel: '', keywords: [] }
    });

    const [analysisResults, setAnalysisResults] = useState({
        score: 0,
        missingSkills: [],
        matchedSkills: [],
        feedback: []
    });

    // Load Profile from Backend on Mount
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch(`${API_URL}/user/profile/alex.johnson@example.com`);
                if (res.ok) {
                    const data = await res.json();
                    setUserProfile(data);
                }
            } catch (err) {
                console.error("Failed to load profile", err);
            }
        };
        // fetchProfile(); // Uncomment when backend is running and data is seeded
    }, []);

    // Save Profile Effect
    const saveProfile = async (profileData) => {
        try {
            setUserProfile(profileData); // Optimistic update
            await fetch(`${API_URL}/user/profile`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(profileData)
            });
        } catch (err) {
            console.error("Failed to save profile", err);
        }
    };

    const analyzeJobDescription = async (text) => {
        // 1. Send to Backend
        try {
            const res = await fetch(`${API_URL}/analyze`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ jobDescription: text })
            });
            const data = await res.json();

            if (data.success) {
                const { parsed } = data;
                setJobDescription({ rawText: text, parsed });

                // 2. Client-side comparison (or move to backend too)
                // For now, we keep the comparison logic here or fetching it from backend if backend did it.
                // Since backend "analyze" only returned parsed data (skills), we do the matching here 
                // to keep frontend responsive or we could ask backend to do it.
                // Let's keep the matching logic here for now as it relies on the *current* profile state.

                const profileSkills = (userProfile.skills || []).map(s => s.toLowerCase());
                const jobSkills = (parsed.skills || []).map(s => s.toLowerCase());

                const matched = jobSkills.filter(s => profileSkills.includes(s));
                const missing = jobSkills.filter(s => !profileSkills.includes(s));

                let score = 0;
                if (jobSkills.length > 0) {
                    score = Math.round((matched.length / jobSkills.length) * 100);
                }

                setAnalysisResults({
                    score,
                    matchedSkills: matched,
                    missingSkills: missing,
                    feedback: []
                });
            }
        } catch (err) {
            console.error("Analysis failed", err);
        }
    };

    const value = {
        userProfile,
        setUserProfile: saveProfile, // Use the wrapper
        jobDescription,
        setJobDescription,
        analysisResults,
        analyzeJobDescription
    };

    return (
        <JobContext.Provider value={value}>
            {children}
        </JobContext.Provider>
    );
};
