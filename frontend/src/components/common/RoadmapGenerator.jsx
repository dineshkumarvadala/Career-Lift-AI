import React from 'react';
import { useJobContext } from '../../context/JobContext';
import Card from './Card';
import { Calendar, CheckCircle, ExternalLink, BookOpen, Clock } from 'lucide-react';
import Button from './Button';

const RoadmapGenerator = () => {
    const { analysisResults } = useJobContext();
    const { missingSkills } = analysisResults;

    if (!missingSkills || missingSkills.length === 0) {
        return (
            <div className="text-center py-12">
                <h3 className="text-xl font-bold text-gray-900">No Learning Plan Needed!</h3>
                <p className="text-gray-600 mt-2">You matched all the skills. Focus on interview prep.</p>
            </div>
        )
    }

    const generatePlan = (skills) => {
        // Mock generation of a 4-week plan
        const weeks = [];
        const skillsPerWeek = Math.ceil(skills.length / 4) || 1;

        for (let i = 0; i < 4; i++) {
            const weekSkills = skills.slice(i * skillsPerWeek, (i + 1) * skillsPerWeek);
            if (weekSkills.length === 0) break;
            weeks.push({
                week: i + 1,
                title: `Week ${i + 1}: ${weekSkills[0]} Fundamentals`,
                skills: weekSkills,
                tasks: [
                    `Watch "Crash Course on ${weekSkills[0]}" on YouTube`,
                    `Read official documentation for ${weekSkills[0]}`,
                    `Build a small "Hello World" project using ${weekSkills[0]}`
                ]
            });
        }
        return weeks;
    };

    const roadmap = generatePlan(missingSkills);

    return (
        <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-900">Your Personalized Learning Roadmap</h2>
                <p className="text-gray-600 mt-2">Based on your skill gaps, here is a structured 30-day plan to get you job-ready.</p>
            </div>

            <div className="relative border-l-4 border-blue-200 ml-4 md:ml-8 space-y-8">
                {roadmap.map((week, index) => (
                    <div key={index} className="relative pl-8">
                        {/* Timeline Dot */}
                        <div className="absolute -left-3.5 bg-blue-500 rounded-full h-6 w-6 border-4 border-white top-1"></div>

                        <Card title={week.title} icon={<Calendar className="w-5 h-5" />}>
                            <div className="space-y-4">
                                <div>
                                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Focus Skills</span>
                                    <div className="flex flex-wrap gap-2 mt-1">
                                        {week.skills.map(s => (
                                            <span key={s} className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded text-sm font-medium">{s}</span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Action Items</span>
                                    <ul className="mt-2 space-y-2">
                                        {week.tasks.map((task, i) => (
                                            <li key={i} className="flex items-start gap-3 text-gray-700 text-sm">
                                                <div className="mt-0.5"><CheckCircle className="w-4 h-4 text-green-500" /></div>
                                                {task}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="pt-4 border-t border-gray-100 flex gap-3">
                                    <Button size="sm" variant="outline" icon={<ExternalLink className="w-4 h-4" />}>
                                        View Resources
                                    </Button>
                                    <Button size="sm" variant="outline" icon={<Clock className="w-4 h-4" />}>
                                        Set Reminder
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RoadmapGenerator;
