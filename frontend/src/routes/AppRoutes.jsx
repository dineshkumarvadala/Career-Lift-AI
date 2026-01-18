import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import CareerAssessment from '../pages/CareerAssessment';
import JDAnalyzer from '../pages/JDAnalyzer';
import ResumeBuilder from '../pages/ResumeBuilder';
import SkillGap from '../pages/SkillGap';
import InterviewPrep from '../pages/InterviewPrep';
import RoadmapPage from '../pages/RoadmapPage';
import NotFound from '../pages/NotFound';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Profile from '../pages/Profile';
import ProtectedRoute from '../components/layout/ProtectedRoute';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/assessment" element={<ProtectedRoute><CareerAssessment /></ProtectedRoute>} />
      <Route path="/jd-analyzer" element={<JDAnalyzer />} />
      <Route path="/resume-builder" element={<ResumeBuilder />} />
      <Route path="/skill-gap" element={<SkillGap />} />
      <Route path="/interview-prep" element={<InterviewPrep />} />
      <Route path="/roadmap" element={<RoadmapPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
