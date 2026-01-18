import React, { useState, useEffect } from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import Input from '../components/common/Input';
import TextArea from '../components/common/TextArea';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import TemplateSelector from '../components/resume/TemplateSelector';
import ResumePreview from '../components/resume/ResumePreview';
import { dummyResumeData } from '../data/dummyResumeData';
import { useJobContext } from '../context/JobContext';
import { Briefcase, Building, Globe, Zap } from 'lucide-react';

const ResumeBuilder = () => {
  const { userProfile, jobDescription, analysisResults } = useJobContext();
  const [selectedTemplate, setSelectedTemplate] = useState('template-one');
  const [showPreview, setShowPreview] = useState(false);
  const [resumeType, setResumeType] = useState('standard'); // standard, startup, mnc, remote
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
    },
    summary: '',
    experience: [],
    education: [],
    projects: [],
    skills: {
      technical: [],
      soft: [],
    },
  });

  useEffect(() => {
    // Load from Profile Context if available
    if (userProfile && userProfile.name) {
      setResumeData(prev => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          fullName: userProfile.name,
          email: userProfile.email,
          phone: userProfile.phone,
        },
        skills: {
          technical: userProfile.skills || [],
          soft: ['Communication', 'Teamwork']
        },
        experience: userProfile.experience || [],
        education: userProfile.education || []
      }));
    }
  }, [userProfile]);

  // Tailor resume based on Type and JD
  useEffect(() => {
    let newSummary = `Experienced professional with expertise in ${resumeData.skills.technical.slice(0, 3).join(', ')}.`;

    if (jobDescription.parsed?.skills.length > 0) {
      const topSkills = jobDescription.parsed.skills.slice(0, 3).join(', ');
      newSummary += ` Proven ability to apply ${topSkills} to drive business goals.`;
    }

    if (resumeType === 'startup') {
      newSummary += " Passionate about wearing multiple hats and building scalable solutions in fast-paced environments.";
    } else if (resumeType === 'mnc') {
      newSummary += " Detailed-oriented with a strong background in enterprise-grade software development and process optimization.";
    } else if (resumeType === 'remote') {
      newSummary += " Self-motivated and proficient in asynchronous communication and remote collaboration tools.";
    }

    setResumeData(prev => ({ ...prev, summary: newSummary }));
  }, [resumeType, jobDescription, resumeData.skills.technical]);


  const handleInputChange = (section, field, value) => {
    if (section === 'personalInfo') {
      setResumeData((prev) => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          [field]: value,
        },
      }));
    } else {
      setResumeData((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const handleUseDemo = () => {
    setResumeData(dummyResumeData);
    setShowPreview(true);
  };

  const handlePreview = () => {
    setShowPreview(true);
  };

  const resumeTypes = [
    { id: 'standard', label: 'Standard', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'startup', label: 'Startup', icon: <Zap className="w-4 h-4" /> },
    { id: 'mnc', label: 'MNC / Corp', icon: <Building className="w-4 h-4" /> },
    { id: 'remote', label: 'Remote', icon: <Globe className="w-4 h-4" /> },
  ];

  return (
    <PageWrapper
      title="Resume Builder"
      subtitle="Create an ATS-optimized resume tailored for your target role"
    >
      <div className="mb-6 flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">1. Choose Template</h3>
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onTemplateSelect={setSelectedTemplate}
          />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">2. Target Job Type (Auto-Tailor)</h3>
          <div className="grid grid-cols-2 gap-2">
            {resumeTypes.map(type => (
              <button
                key={type.id}
                onClick={() => setResumeType(type.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-sm font-medium transition-all ${resumeType === type.id
                    ? 'bg-blue-50 border-blue-500 text-blue-700 ring-1 ring-blue-500'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
              >
                {type.icon}
                {type.label}
              </button>
            ))}
          </div>
          {analysisResults.score > 0 && (
            <div className="mt-2 text-xs text-green-600 bg-green-50 px-2 py-1 rounded border border-green-100">
              ✨ Tailoring based on JD Analysis (Match: {analysisResults.score}%)
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card title="Personal Information">
            <div className="space-y-4">
              <Input
                label="Full Name"
                name="fullName"
                value={resumeData.personalInfo.fullName}
                onChange={(e) => handleInputChange('personalInfo', 'fullName', e.target.value)}
                placeholder="John Doe"
              />
              <Input
                label="Email"
                type="email"
                name="email"
                value={resumeData.personalInfo.email}
                onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                placeholder="john.doe@email.com"
              />
              <Input
                label="Phone"
                name="phone"
                value={resumeData.personalInfo.phone}
                onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                placeholder="+1 (555) 123-4567"
              />
              <Input
                label="Location"
                name="location"
                value={resumeData.personalInfo.location}
                onChange={(e) => handleInputChange('personalInfo', 'location', e.target.value)}
                placeholder="San Francisco, CA"
              />
              <Input
                label="LinkedIn"
                name="linkedin"
                value={resumeData.personalInfo.linkedin}
                onChange={(e) => handleInputChange('personalInfo', 'linkedin', e.target.value)}
                placeholder="linkedin.com/in/johndoe"
              />
              <Input
                label="GitHub"
                name="github"
                value={resumeData.personalInfo.github}
                onChange={(e) => handleInputChange('personalInfo', 'github', e.target.value)}
                placeholder="github.com/johndoe"
              />
            </div>
          </Card>

          <Card title="Professional Summary">
            <div className="relative">
              <TextArea
                name="summary"
                value={resumeData.summary}
                onChange={(e) => handleInputChange(null, 'summary', e.target.value)}
                placeholder="Write a brief professional summary..."
                rows={6}
              />
              <div className="absolute top-2 right-2">
                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded opacity-80">AI Enhanced</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              This summary is automatically tailored based on your selected job type and the analyzed Job Description.
            </p>
          </Card>

          <div className="flex gap-4">
            <Button onClick={handlePreview} fullWidth>
              Update Preview
            </Button>
            <Button variant="outline" onClick={handleUseDemo} fullWidth>
              Load Demo Data
            </Button>
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          {showPreview ? (
            <ResumePreview data={resumeData} templateId={selectedTemplate} />
          ) : (
            <Card>
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📄</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Resume Preview
                </h3>
                <p className="text-gray-600">
                  Fill in your details and click "Preview Resume" to see your resume
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </PageWrapper>
  );
};

export default ResumeBuilder;
