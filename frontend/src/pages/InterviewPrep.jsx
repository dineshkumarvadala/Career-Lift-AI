import React, { useState, useEffect } from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { dummyInterviewQuestions } from '../data/dummyResumeData';
import { Code, Users, ChevronDown, ChevronUp, Star, Lightbulb } from 'lucide-react';
import { useJobContext } from '../context/JobContext';

const InterviewPrep = () => {
  const { jobDescription } = useJobContext();
  const [activeTab, setActiveTab] = useState('technical');
  const [expandedQuestions, setExpandedQuestions] = useState(new Set());
  const [customQuestions, setCustomQuestions] = useState([]);

  useEffect(() => {
    // Filter/Add questions based on JD skills
    if (jobDescription.parsed?.skills.length > 0) {
      const jdSkills = jobDescription.parsed.skills.map(s => s.toLowerCase());
      // Simple mock logic: If strict match in jdSkills, prioritize those.
      // Since we don't have a backend to generate Qs, we will stick to dummy list but maybe highlight relevance.
      // Or we can add some 'Generated' questions.
      const generated = jdSkills.map(skill => ({
        question: `In your experience with ${skill}, what is the most challenging problem you've solved?`,
        category: 'Technical / Experience',
        isGenerated: true
      }));
      setCustomQuestions(generated);
    }
  }, [jobDescription]);

  const toggleQuestion = (index) => {
    const newExpanded = new Set(expandedQuestions);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedQuestions(newExpanded);
  };

  const baseQuestions = activeTab === 'technical'
    ? dummyInterviewQuestions.technical
    : dummyInterviewQuestions.behavioral;

  // Merge custom questions if technical tab is active
  const questions = activeTab === 'technical' ? [...customQuestions, ...baseQuestions] : baseQuestions;

  return (
    <PageWrapper
      title="Interview Preparation"
      subtitle="Practice with curated technical and behavioral interview questions"
    >
      <div className="space-y-6">
        <div className="flex gap-4">
          <Button
            variant={activeTab === 'technical' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('technical')}
            className="flex items-center gap-2"
          >
            <Code className="w-5 h-5" />
            Technical Questions ({questions.length})
          </Button>
          <Button
            variant={activeTab === 'behavioral' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('behavioral')}
            className="flex items-center gap-2"
          >
            <Users className="w-5 h-5" />
            Behavioral Questions ({dummyInterviewQuestions.behavioral.length})
          </Button>
        </div>

        <div className="space-y-4">
          {questions.map((item, index) => (
            <Card key={index} className={`transition-all duration-200 ${item.isGenerated ? 'border-l-4 border-l-purple-500' : ''}`}>
              <div
                className="flex justify-between items-start cursor-pointer"
                onClick={() => toggleQuestion(index)}
              >
                <div className="flex-1">
                  <div className="flex items-start gap-3">
                    <span className={`font-semibold text-sm px-2 py-1 rounded flex-shrink-0 ${item.isGenerated ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                      {item.isGenerated ? 'AI Generated' : `Q${index + 1}`}
                    </span>
                    <div className="flex-1">
                      <p className="text-gray-900 font-medium">{item.question}</p>
                      <span className="text-xs text-gray-500 mt-1 inline-block">
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="ml-4 p-1 hover:bg-gray-100 rounded transition-colors">
                  {expandedQuestions.has(index) ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </button>
              </div>

              {expandedQuestions.has(index) && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2"><Lightbulb className="w-4 h-4" /> Tips for answering:</h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      {activeTab === 'technical' ? (
                        <>
                          <li>• Start with a clear definition or explanation</li>
                          <li>• Provide examples or use cases</li>
                          <li>• Mention any trade-offs or limitations</li>
                          <li>• Connect to real-world applications</li>
                        </>
                      ) : (
                        <>
                          <div className="mb-2 p-2 bg-white rounded border border-blue-100">
                            <strong className="text-blue-700 block mb-1">Use the S.T.A.R Method:</strong>
                            <ul className="list-disc pl-4 space-y-1">
                              <li><strong>Situation:</strong> Set the scene.</li>
                              <li><strong>Task:</strong> Describe your responsibility.</li>
                              <li><strong>Action:</strong> Explain steps you took.</li>
                              <li><strong>Result:</strong> Share outcomes (quantify if possible).</li>
                            </ul>
                          </div>
                        </>
                      )}
                    </ul>
                  </div>

                  {item.isGenerated && (
                    <div className="mt-3 text-sm text-gray-600 bg-purple-50 p-2 rounded">
                      <p>This question is based on the JD requirement: <strong>{item.question.split('with ')[1]?.split(',')[0]}</strong>.</p>
                    </div>
                  )}

                </div>
              )}
            </Card>
          ))}
        </div>

        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">
            Interview Preparation Tips
          </h3>
          <ul className="space-y-2 text-blue-800">
            <li>• Practice answering questions out loud</li>
            <li>• Research the company and role thoroughly</li>
            <li>• Prepare questions to ask the interviewer</li>
            <li>• Review your resume and be ready to discuss each point</li>
            <li>• Conduct mock interviews with friends or mentors</li>
            <li>• Stay calm and take your time to think before answering</li>
          </ul>
        </Card>
      </div>
    </PageWrapper>
  );
};

export default InterviewPrep;
