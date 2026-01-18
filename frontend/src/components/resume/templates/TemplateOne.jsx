import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

const TemplateOne = ({ data }) => {
  return (
    <div className="bg-white p-8 shadow-lg max-w-4xl mx-auto">
      <div className="border-l-4 border-blue-600 pl-4 mb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {data.personalInfo?.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          {data.personalInfo?.email && (
            <div className="flex items-center gap-1">
              <Mail className="w-4 h-4" />
              <span>{data.personalInfo.email}</span>
            </div>
          )}
          {data.personalInfo?.phone && (
            <div className="flex items-center gap-1">
              <Phone className="w-4 h-4" />
              <span>{data.personalInfo.phone}</span>
            </div>
          )}
          {data.personalInfo?.location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{data.personalInfo.location}</span>
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-blue-600 mt-2">
          {data.personalInfo?.linkedin && (
            <div className="flex items-center gap-1">
              <Linkedin className="w-4 h-4" />
              <span>{data.personalInfo.linkedin}</span>
            </div>
          )}
          {data.personalInfo?.github && (
            <div className="flex items-center gap-1">
              <Github className="w-4 h-4" />
              <span>{data.personalInfo.github}</span>
            </div>
          )}
          {data.personalInfo?.portfolio && (
            <div className="flex items-center gap-1">
              <Globe className="w-4 h-4" />
              <span>{data.personalInfo.portfolio}</span>
            </div>
          )}
        </div>
      </div>

      {data.summary && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2 pb-1 border-b-2 border-blue-600">
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">{data.summary}</p>
        </div>
      )}

      {data.experience && data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-600">
            Work Experience
          </h2>
          {data.experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-lg font-semibold text-gray-900">{exp.title}</h3>
                <span className="text-sm text-gray-600">{exp.startDate} - {exp.endDate}</span>
              </div>
              <div className="text-blue-600 font-medium mb-2">
                {exp.company} | {exp.location}
              </div>
              <ul className="list-disc list-inside space-y-1">
                {exp.responsibilities?.map((resp, idx) => (
                  <li key={idx} className="text-gray-700">{resp}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {data.projects && data.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-600">
            Projects
          </h2>
          {data.projects.map((project, index) => (
            <div key={index} className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
              <p className="text-gray-700 mb-1">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-2">
                {project.technologies?.map((tech, idx) => (
                  <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                    {tech}
                  </span>
                ))}
              </div>
              <ul className="list-disc list-inside space-y-1">
                {project.achievements?.map((achievement, idx) => (
                  <li key={idx} className="text-gray-700 text-sm">{achievement}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {data.education && data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-600">
            Education
          </h2>
          {data.education.map((edu, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{edu.degree}</h3>
                  <p className="text-blue-600 font-medium">{edu.institution}</p>
                </div>
                <span className="text-sm text-gray-600">{edu.graduationDate}</span>
              </div>
              {edu.gpa && <p className="text-gray-700 text-sm">GPA: {edu.gpa}</p>}
            </div>
          ))}
        </div>
      )}

      {data.skills && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-600">
            Skills
          </h2>
          {data.skills.technical && data.skills.technical.length > 0 && (
            <div className="mb-3">
              <h3 className="font-semibold text-gray-900 mb-2">Technical Skills</h3>
              <div className="flex flex-wrap gap-2">
                {data.skills.technical.map((skill, idx) => (
                  <span key={idx} className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
          {data.skills.soft && data.skills.soft.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Soft Skills</h3>
              <div className="flex flex-wrap gap-2">
                {data.skills.soft.map((skill, idx) => (
                  <span key={idx} className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {data.certifications && data.certifications.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-600">
            Certifications
          </h2>
          {data.certifications.map((cert, index) => (
            <div key={index} className="mb-2">
              <h3 className="font-semibold text-gray-900">{cert.name}</h3>
              <p className="text-gray-700 text-sm">{cert.issuer} - {cert.date}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TemplateOne;
