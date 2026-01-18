import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Target, TrendingUp, MessageSquare } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FileText className="w-12 h-12" />,
      title: 'Analyze Job Description',
      description: 'Extract key requirements and skills from job postings to understand what employers are looking for.',
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: 'Build ATS Resume',
      description: 'Create professional, ATS-optimized resumes that pass automated screening systems.',
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: 'Identify Skill Gaps',
      description: 'Compare your skills with job requirements and get recommendations for improvement.',
    },
    {
      icon: <MessageSquare className="w-12 h-12" />,
      title: 'Prepare for Interviews',
      description: 'Practice with curated technical and behavioral interview questions.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            CareerLift AI
          </h1>
          <p className="text-2xl md:text-3xl mb-4 font-light">
            From Unemployment to Employability
          </p>
          <p className="text-lg md:text-xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Your AI-powered career companion helping you analyze job descriptions,
            build perfect resumes, identify skill gaps, and ace interviews.
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/assessment')}
            className="bg-blue-600 text-white border-2 border-blue-600 hover:bg-white hover:text-blue-600 font-semibold text-lg px-8 py-4 transition-colors duration-300"
          >
            Start Career Assessment
          </Button>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          How We Help You Succeed
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              icon={feature.icon}
              title={feature.title}
              hoverable
            >
              <p className="text-gray-600">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Ready to Transform Your Career?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Join thousands of job seekers who have successfully landed their dream jobs
              using our AI-powered career tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate('/assessment')}
              >
                Get Started
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/jd-analyzer')}
              >
                Try JD Analyzer
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
