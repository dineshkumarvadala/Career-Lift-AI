import React from 'react';

const TemplateTwo = ({ data }) => {
  return (
    <div className="bg-white p-8 shadow-lg max-w-4xl mx-auto">
      <div className="text-center mb-8 pb-6 border-b border-gray-300">
        <h1 className="text-4xl font-light text-gray-900 mb-3">
          {data.personalInfo?.fullName || 'Your Name'}
        </h1>
        <div className="text-sm text-gray-600 space-x-3">
          {data.personalInfo?.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo?.phone && <span>•</span>}
          {data.personalInfo?.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo?.location && <span>•</span>}
          {data.personalInfo?.location && <span>{data.personalInfo.location}</span>}
        </div>
        <div className="text-sm text-gray-600 mt-1">
          {data.personalInfo?.linkedin && <span>{data.personalInfo.linkedin}</span>}
          {data.personalInfo?.github && <span> • {data.personalInfo.github}</span>}
          {data.personalInfo?.portfolio && <span> • {data.personalInfo.portfolio}</span>}
        </div>
      </div>

      {data.summary && (
        <div className="mb-8">
          <p className="text-gray-700 text-center leading-relaxed italic">{data.summary}</p>
        </div>
      )}

      {data.experience && data.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 uppercase tracking-wide">
            Experience
          </h2>
          {data.experience.map((exp, index) => (
            <div key={index} className="mb-5">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-base font-semibold text-gray-900">{exp.title}</h3>
                <span className="text-xs text-gray-500">{exp.startDate} - {exp.endDate}</span>
              </div>
              <div className="text-gray-600 text-sm mb-2">
                {exp.company}, {exp.location}
              </div>
              <ul className="space-y-1 ml-4">
                {exp.responsibilities?.map((resp, idx) => (
                  <li key={idx} className="text-gray-700 text-sm leading-relaxed">
                    {resp}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {data.education && data.education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 uppercase tracking-wide">
            Education
          </h2>
          {data.education.map((edu, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="text-base font-semibold text-gray-900">{edu.degree}</h3>
                  <p className="text-gray-600 text-sm">{edu.institution}</p>
                </div>
                <span className="text-xs text-gray-500">{edu.graduationDate}</span>
              </div>
              {edu.gpa && <p className="text-gray-700 text-xs mt-1">GPA: {edu.gpa}</p>}
            </div>
          ))}
        </div>
      )}

      {data.projects && data.projects.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 uppercase tracking-wide">
            Projects
          </h2>
          {data.projects.map((project, index) => (
            <div key={index} className="mb-4">
              <h3 className="text-base font-semibold text-gray-900">{project.name}</h3>
              <p className="text-gray-700 text-sm mb-1">{project.description}</p>
              <p className="text-gray-600 text-xs mb-1">
                <span className="font-medium">Technologies:</span> {project.technologies?.join(', ')}
              </p>
              <ul className="space-y-1 ml-4">
                {project.achievements?.map((achievement, idx) => (
                  <li key={idx} className="text-gray-700 text-xs">{achievement}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {data.skills && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 uppercase tracking-wide">
            Skills
          </h2>
          {data.skills.technical && data.skills.technical.length > 0 && (
            <div className="mb-2">
              <span className="font-medium text-gray-900 text-sm">Technical: </span>
              <span className="text-gray-700 text-sm">{data.skills.technical.join(' • ')}</span>
            </div>
          )}
          {data.skills.soft && data.skills.soft.length > 0 && (
            <div>
              <span className="font-medium text-gray-900 text-sm">Soft Skills: </span>
              <span className="text-gray-700 text-sm">{data.skills.soft.join(' • ')}</span>
            </div>
          )}
        </div>
      )}

      {data.certifications && data.certifications.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 uppercase tracking-wide">
            Certifications
          </h2>
          {data.certifications.map((cert, index) => (
            <div key={index} className="mb-2">
              <span className="font-medium text-gray-900 text-sm">{cert.name}</span>
              <span className="text-gray-700 text-sm"> - {cert.issuer}, {cert.date}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TemplateTwo;
