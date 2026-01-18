import React, { useState } from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import TextArea from '../components/common/TextArea';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { useJobContext } from '../context/JobContext';
import { Target, Award, BookOpen, Briefcase, CheckCircle, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const JDAnalyzer = () => {
  const { analyzeJobDescription, jobDescription: contextJD, analysisResults } = useJobContext();
  const [inputText, setInputText] = useState(contextJD.rawText || '');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Simulate processing time
    setTimeout(() => {
      analyzeJobDescription(inputText);
      setIsAnalyzing(false);
    }, 1000);
  };

  const hasAnalysis = contextJD.parsed && contextJD.parsed.skills.length > 0;

  return (
    <PageWrapper
      title="Job Description Analyzer"
      subtitle="Paste a job description to extract key requirements and insights"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <Card title="Job Description">
            <TextArea
              name="jobDescription"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste the job description here (e.g. 'We are looking for a Senior React Developer with Node.js experience...')"
              rows={15}
            />
            <div className="mt-4 flex gap-4">
              <Button
                fullWidth
                onClick={handleAnalyze}
                disabled={!inputText.trim() || isAnalyzing}
              >
                {isAnalyzing ? 'Analyzing...' : 'Analyze Job Description'}
              </Button>
            </div>
            {hasAnalysis && (
              <div className="mt-4">
                <p className="text-sm text-gray-500 text-center">
                  Analysis complete! Check the results on the right.
                </p>
              </div>
            )}
          </Card>
        </div>

        <div>
          {hasAnalysis ? (
            <div className="space-y-6">
              <Card
                icon={<Briefcase className="w-6 h-6" />}
                title="Analysis Summary"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600">Match Score</span>
                  <span className={`text-2xl font-bold ${analysisResults.score > 70 ? 'text-green-600' : 'text-orange-500'}`}>
                    {analysisResults.score}%
                  </span>
                </div>

                <p className="text-gray-700">
                  We identified {contextJD.parsed.skills.length} key skills in this job description.
                  You match {analysisResults.matchedSkills.length} of them.
                </p>

                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => navigate('/skill-gap')}>View Detailed Gap Analysis</Button>
                </div>
              </Card>

              <Card
                icon={<Target className="w-6 h-6" />}
                title="Required Skills Detected"
              >
                <div className="flex flex-wrap gap-2">
                  {contextJD.parsed.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>

              <Card
                icon={<Award className="w-6 h-6" />}
                title="Experience Level"
              >
                <p className="text-gray-700">{contextJD.parsed.experienceLevel}</p>
              </Card>
            </div>
          ) : (
            <Card>
              <div className="text-center py-12">
                <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No Analysis Yet
                </h3>
                <p className="text-gray-600">
                  Paste a job description and click analyze to see detailed insights
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </PageWrapper>
  );
};

export default JDAnalyzer;
