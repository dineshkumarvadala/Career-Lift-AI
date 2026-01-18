import React from 'react';
import { FileText, Check } from 'lucide-react';
import { resumeTemplates } from '../../data/templates';
import Card from '../common/Card';

const TemplateSelector = ({ selectedTemplate, onTemplateSelect }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose a Template</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {resumeTemplates.map((template) => (
          <div
            key={template.id}
            onClick={() => onTemplateSelect(template.id)}
            className="relative"
          >
            <Card
              hoverable
              className={`cursor-pointer transition-all ${
                selectedTemplate === template.id
                  ? 'ring-2 ring-blue-600 border-blue-600'
                  : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <h4 className="font-semibold text-gray-900">{template.name}</h4>
                  </div>
                  <p className="text-sm text-gray-600">{template.description}</p>
                </div>
                {selectedTemplate === template.id && (
                  <div className="ml-2">
                    <div className="bg-blue-600 rounded-full p-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;
