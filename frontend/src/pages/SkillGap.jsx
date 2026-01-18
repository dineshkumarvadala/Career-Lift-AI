import React, { useMemo } from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import Card from '../components/common/Card';
import ProgressBar from '../components/common/ProgressBar';
import { useJobContext } from '../context/JobContext';
import { CheckCircle, XCircle, Lightbulb, FileText, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

const SkillGap = () => {
  const { analysisResults, jobDescription } = useJobContext();
  const { score, matchedSkills, missingSkills } = analysisResults;

  const getProgressColor = (percentage) => {
    if (percentage >= 75) return 'green';
    if (percentage >= 50) return 'yellow';
    return 'red';
  };

  const atsPrediction = useMemo(() => {
    if (score >= 80) return { label: 'High Probability', color: 'text-green-600', text: 'Your resume is highly optimized for this role.' };
    if (score >= 50) return { label: 'Medium Probability', color: 'text-yellow-600', text: 'You have a decent chance, but missing keywords might hurt your ranking.' };
    return { label: 'Low Probability', color: 'text-red-600', text: 'Your resume is likely to be filtered out by ATS due to missing critical skills.' };
  }, [score]);

  const hasData = jobDescription.rawText.length > 0;

  if (!hasData) {
    return (
      <PageWrapper title="Skill Gap Analysis">
        <Card>
          <div className="text-center py-12">
            <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Job Description Found</h3>
            <p className="text-gray-600 mb-6">Please analyze a job description first to see your skill gaps.</p>
            <Link to="/jd-analyzer">
              <Button>Go to JD Analyzer</Button>
            </Link>
          </div>
        </Card>
      </PageWrapper>
    )
  }

  // Generate dynamic recommendations
  const dynamicRecommendations = [
    missingSkills.length > 0 ? `Learn ${missingSkills[0]} to boost your match score significantly.` : "Review your project portfolio to ensure it highlights your strengths.",
    "Customize your resume summary to include keywords from the job description.",
    "Prepare for technical interview questions related to the matched skills."
  ];

  return (
    <PageWrapper
      title="Skill Gap Analysis"
      subtitle="Compare your skills with job requirements and get personalized recommendations"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <div className="text-center py-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Match Score
              </h2>
              <p className="text-gray-600 mb-6">
                Based on the job description analysis and your profile
              </p>
              <div className="max-w-xs mx-auto">
                <ProgressBar
                  progress={score}
                  color={getProgressColor(score)}
                  size="lg"
                />
              </div>
              <p className="mt-4 text-gray-700">
                {score >= 75 && "Excellent match! You have most of the required skills."}
                {score >= 50 && score < 75 && "Good match! Consider acquiring a few more skills."}
                {score < 50 && "There's room for improvement. Focus on developing missing skills."}
              </p>
            </div>
          </Card>

          <Card title="ATS Prediction & Insights" icon={<FileText className="w-6 h-6" />}>
            <div className="flex flex-col h-full justify-center">
              <div className="mb-6 text-center">
                <span className="text-gray-500 text-sm uppercase tracking-wider font-semibold">Selection Probability</span>
                <h3 className={`text-3xl font-bold mt-2 ${atsPrediction.color}`}>{atsPrediction.label}</h3>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <p className="text-gray-700 italic">"{atsPrediction.text}"</p>
              </div>
            </div>
          </Card>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card
            icon={<CheckCircle className="w-6 h-6" />}
            title="Matched Skills"
            subtitle={`${matchedSkills.length} skills match the job requirements`}
          >
            <div className="space-y-2">
              {matchedSkills.length > 0 ? matchedSkills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-2 bg-green-50 rounded-lg"
                >
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-800 font-medium capitalize">{skill}</span>
                </div>
              )) : <p className="text-gray-500 italic">No matching skills found yet.</p>}
            </div>
          </Card>

          <Card
            icon={<XCircle className="w-6 h-6" />}
            title="Missing Skills"
            subtitle={`${missingSkills.length} skills to develop`}
          >
            <div className="space-y-2">
              {missingSkills.length > 0 ? missingSkills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-2 bg-red-50 rounded-lg"
                >
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                  <span className="text-gray-800 font-medium capitalize">{skill}</span>
                </div>
              )) : <p className="text-gray-500 italic">No missing skills! You are a perfect match.</p>}
            </div>
          </Card>
        </div>

        <Card
          icon={<Lightbulb className="w-6 h-6" />}
          title="Recommendations"
          subtitle="Steps to improve your profile"
        >
          <ul className="space-y-3">
            {dynamicRecommendations.map((recommendation, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="bg-blue-100 text-blue-800 font-semibold text-sm px-2 py-1 rounded flex-shrink-0">
                  {index + 1}
                </span>
                <span className="text-gray-700">{recommendation}</span>
              </li>
            ))}
          </ul>
        </Card>

        {missingSkills.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold text-blue-900 mb-1">
                Need help learning these skills?
              </h3>
              <p className="text-blue-800 text-sm">
                Generate a personalized learning roadmap to close these gaps.
              </p>
            </div>
            <Link to="/roadmap">
              <Button>Create Roadmap</Button>
            </Link>
          </div>
        )}

      </div>
    </PageWrapper>
  );
};

export default SkillGap;
