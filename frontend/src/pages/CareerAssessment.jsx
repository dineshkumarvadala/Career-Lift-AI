import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';
import Input from '../components/common/Input';
import TextArea from '../components/common/TextArea';
import Button from '../components/common/Button';
import ProgressBar from '../components/common/ProgressBar';
import Card from '../components/common/Card';
import { useJobContext } from '../context/JobContext';
import AuthContext from '../context/AuthContext';
import { Plus, X, Save, Edit } from 'lucide-react';

const CareerAssessment = () => {
  const navigate = useNavigate();
  const { setUserProfile } = useJobContext();
  const { user, updateProfile } = useContext(AuthContext);
  const [currentStep, setCurrentStep] = useState(1);
  const [isEditing, setIsEditing] = useState(true);
  const totalSteps = 5;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',

    // Education specific fields
    edu10th: { school: '', year: '', percentage: '' },
    edu12th: { school: '', year: '', percentage: '' },
    graduation: { degree: '', institution: '', year: '', percentage: '' },

    skills: '',
    experienceLevel: '',
    yearsOfExperience: '',
    careerGoals: '',

    projects: [],
    certificates: []
  });

  // Load user data when component mounts or user changes
  useEffect(() => {
    if (user) {
      // Helper to find specific education
      const findEdu = (degreeName) => user.education?.find(e => e.degree === degreeName) || {};
      const gradEdu = user.education?.find(e => e.degree !== '10th Grade' && e.degree !== '12th Grade') || {};

      // Check if user has existing data to determine mode
      const hasData = (user.activeDetails !== undefined) || (user.skills && user.skills.length > 0) || (user.education && user.education.length > 0);
      setIsEditing(!hasData);

      setFormData(prev => ({
        ...prev,
        fullName: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        skills: Array.isArray(user.skills) ? user.skills.join(', ') : (user.skills || ''),
        projects: user.projects || [],
        certificates: user.certificates || [],

        // Map education
        edu10th: {
          school: findEdu('10th Grade').school || '',
          year: findEdu('10th Grade').year || '',
          percentage: findEdu('10th Grade').percentage || ''
        },
        edu12th: {
          school: findEdu('12th Grade').school || '',
          year: findEdu('12th Grade').year || '',
          percentage: findEdu('12th Grade').percentage || ''
        },
        graduation: {
          degree: gradEdu.degree || '',
          institution: gradEdu.school || '',
          year: gradEdu.year || '',
          percentage: gradEdu.percentage || ''
        },

        // Try to map experience/career goals if stored somehow (user model has experience array)
        // For now, simple mapping if available
        experienceLevel: '', // Not strictly stored in user model structure yet as a single field
        yearsOfExperience: user.experience?.[0]?.duration?.replace(' years', '') || '',
        careerGoals: user.experience?.[0]?.description || ''
      }));
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNestedInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  // Project handlers
  const handleProjectChange = (e, index, field) => {
    const newProjects = [...formData.projects];
    newProjects[index] = { ...newProjects[index], [field]: e.target.value };
    setFormData({ ...formData, projects: newProjects });
  };

  const addProject = () => {
    setFormData({ ...formData, projects: [...formData.projects, { title: '', description: '', link: '' }] });
  };

  const removeProject = (index) => {
    const newProjects = formData.projects.filter((_, i) => i !== index);
    setFormData({ ...formData, projects: newProjects });
  };

  // Certificate handlers
  const handleCertificateChange = (e, index, field) => {
    const newCertificates = [...formData.certificates];
    newCertificates[index] = { ...newCertificates[index], [field]: e.target.value };
    setFormData({ ...formData, certificates: newCertificates });
  };

  const addCertificate = () => {
    setFormData({ ...formData, certificates: [...formData.certificates, { name: '', issuer: '', year: '', link: '' }] });
  };

  const removeCertificate = (index) => {
    const newCertificates = formData.certificates.filter((_, i) => i !== index);
    setFormData({ ...formData, certificates: newCertificates });
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const prepareProfileData = () => {
    return {
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      skills: typeof formData.skills === 'string' ? formData.skills.split(',').map(s => s.trim()) : formData.skills,
      experience: [
        {
          role: 'Experience', // Placeholder as per previous logic
          company: 'N/A',
          duration: `${formData.yearsOfExperience} years`,
          description: formData.careerGoals
        }
      ],
      education: [
        { degree: '10th Grade', school: formData.edu10th.school, year: formData.edu10th.year, percentage: formData.edu10th.percentage },
        { degree: '12th Grade', school: formData.edu12th.school, year: formData.edu12th.year, percentage: formData.edu12th.percentage },
        { degree: formData.graduation.degree, school: formData.graduation.institution, year: formData.graduation.year, percentage: formData.graduation.percentage }
      ].filter(edu => edu.school),
      projects: formData.projects,
      certificates: formData.certificates
    };
  };

  const handleSave = async () => {
    const profileData = prepareProfileData();
    const res = await updateProfile(profileData);
    if (res.success) {
      alert('Progress saved successfully!');
    } else {
      alert('Failed to save progress: ' + res.message);
    }
  };

  const handleSubmit = async () => {
    const profileData = prepareProfileData();

    // Save to global job context
    setUserProfile(profileData);

    // Save to persistent DB
    await updateProfile(profileData);

    navigate('/jd-analyzer');
  };

  const progress = (currentStep / totalSteps) * 100;

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Card title="Personal Information" subtitle="Tell us about yourself">
            <div className="space-y-4">
              <Input
                label="Full Name"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                required
                disabled={!isEditing}
              />
              <Input
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your.email@example.com"
                required
                disabled // Email usually shouldn't change for logged in user here
              />
              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+1 (555) 123-4567"
                disabled={!isEditing}
              />
            </div>
          </Card>
        );

      case 2:
        return (
          <Card title="Education Background" subtitle="Share your educational qualifications">
            <div className="space-y-6">
              {/* 10th Details */}
              <div className="border p-4 rounded-md bg-gray-50">
                <h4 className="font-medium mb-3">10th Grade</h4>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Input label="School Name" value={formData.edu10th.school} onChange={(e) => handleNestedInputChange('edu10th', 'school', e.target.value)} placeholder="School Name" disabled={!isEditing} />
                  <Input label="Year" value={formData.edu10th.year} onChange={(e) => handleNestedInputChange('edu10th', 'year', e.target.value)} placeholder="Year" disabled={!isEditing} />
                  <Input label="Percentage/CGPA" value={formData.edu10th.percentage} onChange={(e) => handleNestedInputChange('edu10th', 'percentage', e.target.value)} placeholder="%" disabled={!isEditing} />
                </div>
              </div>

              {/* 12th Details */}
              <div className="border p-4 rounded-md bg-gray-50">
                <h4 className="font-medium mb-3">12th Grade / Diploma</h4>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Input label="School/College" value={formData.edu12th.school} onChange={(e) => handleNestedInputChange('edu12th', 'school', e.target.value)} placeholder="School/College" disabled={!isEditing} />
                  <Input label="Year" value={formData.edu12th.year} onChange={(e) => handleNestedInputChange('edu12th', 'year', e.target.value)} placeholder="Year" disabled={!isEditing} />
                  <Input label="Percentage/CGPA" value={formData.edu12th.percentage} onChange={(e) => handleNestedInputChange('edu12th', 'percentage', e.target.value)} placeholder="%" disabled={!isEditing} />
                </div>
              </div>

              {/* Graduation Details */}
              <div className="border p-4 rounded-md bg-gray-50">
                <h4 className="font-medium mb-3">Graduation</h4>
                <div className="space-y-4">
                  <Input label="Degree" value={formData.graduation.degree} onChange={(e) => handleNestedInputChange('graduation', 'degree', e.target.value)} placeholder="e.g., B.Tech, BSc" disabled={!isEditing} />
                  <Input label="Institution" value={formData.graduation.institution} onChange={(e) => handleNestedInputChange('graduation', 'institution', e.target.value)} placeholder="University/College" disabled={!isEditing} />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input label="Year" value={formData.graduation.year} onChange={(e) => handleNestedInputChange('graduation', 'year', e.target.value)} placeholder="Year" disabled={!isEditing} />
                    <Input label="Percentage/CGPA" value={formData.graduation.percentage} onChange={(e) => handleNestedInputChange('graduation', 'percentage', e.target.value)} placeholder="%" disabled={!isEditing} />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        );

      case 3:
        return (
          <Card title="Projects & Certificates" subtitle="Showcase your work and achievements">
            <div className="space-y-6">
              {/* Projects Section */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-700">Projects</label>
                  {isEditing && (
                    <button type="button" onClick={addProject} className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-500">
                      <Plus className="h-4 w-4 mr-1" /> Add Project
                    </button>
                  )}
                </div>
                {formData.projects.map((proj, index) => (
                  <div key={index} className="border p-4 rounded-md mb-2 bg-gray-50 relative">
                    {isEditing && (
                      <button type="button" onClick={() => removeProject(index)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                    <div className="space-y-3">
                      <Input placeholder="Project Title" value={proj.title} onChange={(e) => handleProjectChange(e, index, 'title')} disabled={!isEditing} />
                      <TextArea placeholder="Description" value={proj.description} onChange={(e) => handleProjectChange(e, index, 'description')} rows={2} disabled={!isEditing} />
                      <Input placeholder="Link (Optional)" value={proj.link} onChange={(e) => handleProjectChange(e, index, 'link')} disabled={!isEditing} />
                    </div>
                  </div>
                ))}
                {formData.projects.length === 0 && <p className="text-sm text-gray-500 italic">No projects added.</p>}
              </div>

              <div className="border-t pt-4"></div>

              {/* Certificates Section */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-700">Certificates</label>
                  {isEditing && (
                    <button type="button" onClick={addCertificate} className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-500">
                      <Plus className="h-4 w-4 mr-1" /> Add Certificate
                    </button>
                  )}
                </div>
                {formData.certificates.map((cert, index) => (
                  <div key={index} className="border p-4 rounded-md mb-2 bg-gray-50 relative">
                    {isEditing && (
                      <button type="button" onClick={() => removeCertificate(index)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <Input placeholder="Certificate Name" value={cert.name} onChange={(e) => handleCertificateChange(e, index, 'name')} disabled={!isEditing} />
                      <Input placeholder="Issuer" value={cert.issuer} onChange={(e) => handleCertificateChange(e, index, 'issuer')} disabled={!isEditing} />
                      <Input placeholder="Year" value={cert.year} onChange={(e) => handleCertificateChange(e, index, 'year')} disabled={!isEditing} />
                      <Input placeholder="Link (Optional)" value={cert.link} onChange={(e) => handleCertificateChange(e, index, 'link')} disabled={!isEditing} />
                    </div>
                  </div>
                ))}
                {formData.certificates.length === 0 && <p className="text-sm text-gray-500 italic">No certificates added.</p>}
              </div>
            </div>
          </Card>
        );

      case 4:
        return (
          <Card title="Skills & Expertise" subtitle="What are your key skills?">
            <div className="space-y-4">
              <TextArea
                label="Technical Skills"
                name="skills"
                value={formData.skills}
                onChange={handleInputChange}
                placeholder="e.g., JavaScript, React, Node.js, Python, SQL"
                rows={5}
                required
                disabled={!isEditing}
              />
              <div className="text-sm text-gray-600">
                Separate skills with commas
              </div>
            </div>
          </Card>
        );

      case 5:
        return (
          <Card title="Experience Level" subtitle="Tell us about your work experience">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Experience Level
                </label>
                <select
                  name="experienceLevel"
                  value={formData.experienceLevel}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:text-gray-500"
                  disabled={!isEditing}
                >
                  <option value="">Select experience level</option>
                  <option value="entry">Entry Level (0-2 years)</option>
                  <option value="mid">Mid Level (3-5 years)</option>
                  <option value="senior">Senior Level (6-10 years)</option>
                  <option value="expert">Expert (10+ years)</option>
                </select>
              </div>
              <Input
                label="Years of Experience"
                type="number"
                name="yearsOfExperience"
                value={formData.yearsOfExperience}
                onChange={handleInputChange}
                placeholder="e.g., 5"
              />
              <TextArea
                label="Career Goals"
                name="careerGoals"
                value={formData.careerGoals}
                onChange={handleInputChange}
                placeholder="What are your career aspirations?"
                rows={4}
              />
            </div>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <PageWrapper
      title="Career Assessment"
      subtitle="Complete this assessment to get personalized career recommendations"
    >
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 flex justify-between items-end">
          <div className="flex-1 mr-4">
            <ProgressBar
              progress={progress}
              label={`Step ${currentStep} of ${totalSteps}`}
              showPercentage={false}
            />
          </div>
          {!isEditing && (
            <Button variant="outline" onClick={() => setIsEditing(true)} className="mb-1">
              <Edit className="w-4 h-4 mr-2" /> Edit Details
            </Button>
          )}
        </div>

        <div className="mb-8">
          {renderStep()}
        </div>

        <div className="flex justify-between">
          <Button
            variant="secondary"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            Previous
          </Button>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={handleSave} className="flex items-center">
              <Save className="w-4 h-4 mr-2" /> Save Progress
            </Button>
            {currentStep < totalSteps ? (
              <Button onClick={handleNext}>
                Next
              </Button>
            ) : (
              <Button onClick={handleSubmit}>
                Complete Assessment
              </Button>
            )}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default CareerAssessment;
