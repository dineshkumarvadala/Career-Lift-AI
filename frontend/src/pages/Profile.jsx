import { useState, useContext, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import { User, Book, Briefcase, Plus, X, Save, Mail, Award, Folder } from 'lucide-react';

const Profile = () => {
    const { user, updateProfile } = useContext(AuthContext);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        education: [],
        skills: [],
        experience: [],
        projects: [],
        certificates: []
    });

    // Load user data into form
    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                education: user.education || [],
                skills: user.skills || [],
                experience: user.experience || [],
                projects: user.projects || [],
                certificates: user.certificates || []
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSkillChange = (e, index) => {
        const newSkills = [...formData.skills];
        newSkills[index] = e.target.value;
        setFormData({ ...formData, skills: newSkills });
    };

    const addSkill = () => {
        setFormData({ ...formData, skills: [...formData.skills, ''] });
    };

    const removeSkill = (index) => {
        const newSkills = formData.skills.filter((_, i) => i !== index);
        setFormData({ ...formData, skills: newSkills });
    };

    // Education handlers
    const handleEducationChange = (e, index, field) => {
        const newEducation = [...formData.education];
        newEducation[index] = { ...newEducation[index], [field]: e.target.value };
        setFormData({ ...formData, education: newEducation });
    };

    const addEducation = () => {
        setFormData({ ...formData, education: [...formData.education, { school: '', degree: '', year: '', percentage: '' }] });
    };

    const removeEducation = (index) => {
        const newEducation = formData.education.filter((_, i) => i !== index);
        setFormData({ ...formData, education: newEducation });
    }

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


    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await updateProfile(formData);
        if (res.success) {
            setIsEditing(false);
            // Optionally show success message
        } else {
            alert(res.message);
        }
    };

    if (!user) {
        return <div className="p-8">Please log in to view your profile.</div>;
    }

    return (
        <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
                    <div>
                        <h3 className="text-lg leading-6 font-medium text-gray-900">User Profile</h3>
                        <p className="mt-1 max-w-2xl text-sm text-gray-500">Personal details and resume information.</p>
                    </div>
                    <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
                    >
                        {isEditing ? 'Cancel' : 'Edit Profile'}
                    </button>
                </div>

                {isEditing ? (
                    <form onSubmit={handleSubmit} className="border-t border-gray-200 px-4 py-5 sm:p-6">
                        <div className="grid grid-cols-6 gap-6">
                            <div className="col-span-6 sm:col-span-4">
                                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input type="text" name="name" value={formData.name} onChange={handleChange} className="mt-1 p-2 border block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
                            </div>

                            <div className="col-span-6 sm:col-span-4">
                                <label className="block text-sm font-medium text-gray-700">Email (Cannot be changed)</label>
                                <input type="text" value={formData.email} disabled className="mt-1 p-2 border block w-full bg-gray-50 shadow-sm sm:text-sm border-gray-300 rounded-md" />
                            </div>

                            {/* Skills Section */}
                            <div className="col-span-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Skills</label>
                                {formData.skills.map((skill, index) => (
                                    <div key={index} className="flex mb-2">
                                        <input
                                            type="text"
                                            value={skill}
                                            onChange={(e) => handleSkillChange(e, index)}
                                            className="flex-1 p-2 border block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                                        />
                                        <button type="button" onClick={() => removeSkill(index)} className="ml-2 text-red-600 hover:text-red-800">
                                            <X className="h-5 w-5" />
                                        </button>
                                    </div>
                                ))}
                                <button type="button" onClick={addSkill} className="inline-flex items-center mt-2 px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200">
                                    <Plus className="h-4 w-4 mr-1" /> Add Skill
                                </button>
                            </div>

                            {/* Education Section */}
                            <div className="col-span-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Education (10th, 12th, Degree)</label>
                                {formData.education.map((edu, index) => (
                                    <div key={index} className="border p-4 rounded-md mb-2 bg-gray-50">
                                        <div className="grid grid-cols-1 gap-y-2 gap-x-4 sm:grid-cols-6">
                                            <div className="sm:col-span-3">
                                                <input placeholder="School/College Name" value={edu.school || ''} onChange={(e) => handleEducationChange(e, index, 'school')} className="p-2 border block w-full shadow-sm sm:text-sm border-gray-300 rounded-md mb-2" />
                                            </div>
                                            <div className="sm:col-span-2">
                                                <input placeholder="Degree/Class (e.g., 10th, 12th, B.Tech)" value={edu.degree || ''} onChange={(e) => handleEducationChange(e, index, 'degree')} className="p-2 border block w-full shadow-sm sm:text-sm border-gray-300 rounded-md mb-2" />
                                            </div>
                                            <div className="sm:col-span-1">
                                                <input placeholder="Year" value={edu.year || ''} onChange={(e) => handleEducationChange(e, index, 'year')} className="p-2 border block w-full shadow-sm sm:text-sm border-gray-300 rounded-md mb-2" />
                                            </div>
                                            <div className="sm:col-span-2">
                                                <input placeholder="Percentage/CGPA" value={edu.percentage || ''} onChange={(e) => handleEducationChange(e, index, 'percentage')} className="p-2 border block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
                                            </div>
                                        </div>
                                        <button type="button" onClick={() => removeEducation(index)} className="mt-2 text-red-600 hover:text-red-800 text-sm flex items-center">
                                            <X className="h-4 w-4 mr-1" /> Remove
                                        </button>
                                    </div>
                                ))}
                                <button type="button" onClick={addEducation} className="inline-flex items-center mt-2 px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200">
                                    <Plus className="h-4 w-4 mr-1" /> Add Education
                                </button>
                            </div>

                            {/* Projects Section */}
                            <div className="col-span-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Projects</label>
                                {formData.projects.map((proj, index) => (
                                    <div key={index} className="border p-4 rounded-md mb-2 bg-gray-50">
                                        <div className="grid grid-cols-1 gap-y-2 gap-x-4">
                                            <div>
                                                <input placeholder="Project Title" value={proj.title || ''} onChange={(e) => handleProjectChange(e, index, 'title')} className="p-2 border block w-full shadow-sm sm:text-sm border-gray-300 rounded-md mb-2" />
                                            </div>
                                            <div>
                                                <input placeholder="Description" value={proj.description || ''} onChange={(e) => handleProjectChange(e, index, 'description')} className="p-2 border block w-full shadow-sm sm:text-sm border-gray-300 rounded-md mb-2" />
                                            </div>
                                            <div>
                                                <input placeholder="Link (Optional)" value={proj.link || ''} onChange={(e) => handleProjectChange(e, index, 'link')} className="p-2 border block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
                                            </div>
                                        </div>
                                        <button type="button" onClick={() => removeProject(index)} className="mt-2 text-red-600 hover:text-red-800 text-sm flex items-center">
                                            <X className="h-4 w-4 mr-1" /> Remove
                                        </button>
                                    </div>
                                ))}
                                <button type="button" onClick={addProject} className="inline-flex items-center mt-2 px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200">
                                    <Plus className="h-4 w-4 mr-1" /> Add Project
                                </button>
                            </div>

                            {/* Certificates Section */}
                            <div className="col-span-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Certificates</label>
                                {formData.certificates.map((cert, index) => (
                                    <div key={index} className="border p-4 rounded-md mb-2 bg-gray-50">
                                        <div className="grid grid-cols-1 gap-y-2 gap-x-4 sm:grid-cols-6">
                                            <div className="sm:col-span-3">
                                                <input placeholder="Certificate Name" value={cert.name || ''} onChange={(e) => handleCertificateChange(e, index, 'name')} className="p-2 border block w-full shadow-sm sm:text-sm border-gray-300 rounded-md mb-2" />
                                            </div>
                                            <div className="sm:col-span-2">
                                                <input placeholder="Issuer" value={cert.issuer || ''} onChange={(e) => handleCertificateChange(e, index, 'issuer')} className="p-2 border block w-full shadow-sm sm:text-sm border-gray-300 rounded-md mb-2" />
                                            </div>
                                            <div className="sm:col-span-1">
                                                <input placeholder="Year" value={cert.year || ''} onChange={(e) => handleCertificateChange(e, index, 'year')} className="p-2 border block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
                                            </div>
                                        </div>
                                        <button type="button" onClick={() => removeCertificate(index)} className="mt-2 text-red-600 hover:text-red-800 text-sm flex items-center">
                                            <X className="h-4 w-4 mr-1" /> Remove
                                        </button>
                                    </div>
                                ))}
                                <button type="button" onClick={addCertificate} className="inline-flex items-center mt-2 px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200">
                                    <Plus className="h-4 w-4 mr-1" /> Add Certificate
                                </button>
                            </div>
                        </div>
                        <div className="mt-6">
                            <button type="submit" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none">
                                <Save className="h-5 w-5 mr-2" /> Save Changes
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
                        <dl className="sm:divide-y sm:divide-gray-200">
                            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500 flex items-center"> <User className="h-4 w-4 mr-2" /> Full name</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{user.name}</dd>
                            </div>
                            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500 flex items-center"> <Mail className="h-4 w-4 mr-2" /> Email address</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{user.email}</dd>
                            </div>
                            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500 flex items-center"> <Briefcase className="h-4 w-4 mr-2" /> Skills</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                    <div className="flex flex-wrap gap-2">
                                        {user.skills && user.skills.length > 0 ? (
                                            user.skills.map((skill, index) => (
                                                <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                                                    {skill}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-gray-400 italic">No skills added yet</span>
                                        )}
                                    </div>
                                </dd>
                            </div>
                            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500 flex items-center"> <Book className="h-4 w-4 mr-2" /> Education</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                    {user.education && user.education.length > 0 ? (
                                        <ul className="list-disc pl-5 space-y-1">
                                            {user.education.map((edu, index) => (
                                                <li key={index}>
                                                    <span className="font-medium">{edu.school}</span> - {edu.degree} ({edu.year}) {edu.percentage && <span>- {edu.percentage}%</span>}
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <span className="text-gray-400 italic">No education details added yet</span>
                                    )}
                                </dd>
                            </div>
                            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500 flex items-center"> <Folder className="h-4 w-4 mr-2" /> Projects</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                    {user.projects && user.projects.length > 0 ? (
                                        <ul className="space-y-2">
                                            {user.projects.map((proj, index) => (
                                                <li key={index} className="border-b pb-2 last:border-b-0">
                                                    <div className="font-medium">{proj.title}</div>
                                                    <div className="text-gray-600 text-sm">{proj.description}</div>
                                                    {proj.link && <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-500 text-sm">View Project</a>}
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <span className="text-gray-400 italic">No projects added yet</span>
                                    )}
                                </dd>
                            </div>
                            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500 flex items-center"> <Award className="h-4 w-4 mr-2" /> Certificates</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                    {user.certificates && user.certificates.length > 0 ? (
                                        <ul className="list-disc pl-5 space-y-1">
                                            {user.certificates.map((cert, index) => (
                                                <li key={index}>
                                                    <span className="font-medium">{cert.name}</span> - {cert.issuer} ({cert.year})
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <span className="text-gray-400 italic">No certificates added yet</span>
                                    )}
                                </dd>
                            </div>
                        </dl>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
