import React from 'react';

const TemplateATS = ({ data }) => {
  return (
    <div className="bg-white p-8 shadow-lg max-w-4xl mx-auto font-sans">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {data.personalInfo?.fullName || 'YOUR NAME'}
        </h1>
        <div className="text-sm text-gray-700">
          {data.personalInfo?.email && <div>{data.personalInfo.email}</div>}
          {data.personalInfo?.phone && <div>{data.personalInfo.phone}</div>}
          {data.personalInfo?.location && <div>{data.personalInfo.location}</div>}
          {data.personalInfo?.linkedin && <div>{data.personalInfo.linkedin}</div>}
          {data.personalInfo?.github && <div>{data.personalInfo.github}</div>}
        </div>
      </div>

      {data.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2">PROFESSIONAL SUMMARY</h2>
          <p className="text-gray-700 leading-relaxed">{data.summary}</p>
        </div>
      )}

      {data.skills && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2">SKILLS</h2>
          {data.skills.technical && data.skills.technical.length > 0 && (
            <div className="mb-2">
              <p className="text-gray-900 font-semibold">Technical Skills:</p>
              <p className="text-gray-700">{data.skills.technical.join(', ')}</p>
            </div>
          )}
          {data.skills.soft && data.skills.soft.length > 0 && (
            <div>
              <p className="text-gray-900 font-semibold">Soft Skills:</p>
              <p className="text-gray-700">{data.skills.soft.join(', ')}</p>
            </div>
          )}
        </div>
      )}

      {data.experience && data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2">WORK EXPERIENCE</h2>
          {data.experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="font-bold text-gray-900">{exp.title}</div>
              <div className="text-gray-700">{exp.company} - {exp.location}</div>
              <div className="text-gray-600 text-sm mb-1">{exp.startDate} - {exp.endDate}</div>
              <ul className="list-none ml-0 space-y-1">
                {exp.responsibilities?.map((resp, idx) => (
                  <li key={idx} className="text-gray-700">- {resp}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {data.projects && data.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2">PROJECTS</h2>
          {data.projects.map((project, index) => (
            <div key={index} className="mb-4">
              <div className="font-bold text-gray-900">{project.name}</div>
              <p className="text-gray-700 mb-1">{project.description}</p>
              <p className="text-gray-700 mb-1">
                <span className="font-semibold">Technologies:</span> {project.technologies?.join(', ')}
              </p>
              <ul className="list-none ml-0 space-y-1">
                {project.achievements?.map((achievement, idx) => (
                  <li key={idx} className="text-gray-700">- {achievement}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {data.education && data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2">EDUCATION</h2>
          {data.education.map((edu, index) => (
            <div key={index} className="mb-3">
              <div className="font-bold text-gray-900">{edu.degree}</div>
              <div className="text-gray-700">{edu.institution} - {edu.location}</div>
              <div className="text-gray-600 text-sm">Graduated: {edu.graduationDate}</div>
              {edu.gpa && <div className="text-gray-700 text-sm">GPA: {edu.gpa}</div>}
            </div>
          ))}
        </div>
      )}

      {data.certifications && data.certifications.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-2">CERTIFICATIONS</h2>
          {data.certifications.map((cert, index) => (
            <div key={index} className="mb-2">
              <div className="font-bold text-gray-900">{cert.name}</div>
              <div className="text-gray-700">{cert.issuer} - {cert.date}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TemplateATS;
