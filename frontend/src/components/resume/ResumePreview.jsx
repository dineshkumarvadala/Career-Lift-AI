import React from 'react';
import TemplateOne from './templates/TemplateOne';
import TemplateTwo from './templates/TemplateTwo';
import TemplateATS from './templates/TemplateATS';

const ResumePreview = ({ data, templateId }) => {
  const renderTemplate = () => {
    switch (templateId) {
      case 'template-one':
        return <TemplateOne data={data} />;
      case 'template-two':
        return <TemplateTwo data={data} />;
      case 'template-ats':
        return <TemplateATS data={data} />;
      default:
        return <TemplateOne data={data} />;
    }
  };

  return (
    <div className="bg-gray-100 p-6 rounded-lg">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Resume Preview</h3>
      <div className="bg-white rounded-lg overflow-hidden shadow-xl">
        {renderTemplate()}
      </div>
    </div>
  );
};

export default ResumePreview;
