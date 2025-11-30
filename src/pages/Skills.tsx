import React from 'react';
import SkillGraph from '../components/SkillGraph';
import ProgressBar from '../components/ProgressBar';

const skillsData = [
    { name: 'Data Analysis', progress: 85, color: 'bg-orange-accent' },
    { name: 'Machine Learning', progress: 60, color: 'bg-blue-accent' },
    // { name: 'Python', progress: 90, color: 'bg-red-accent' },
    { name: 'Project Management', progress: 75, color: 'bg-teal-accent' },
    { name: 'SQL', progress: 70, color: 'bg-purple-accent' },
];

const Skills: React.FC = () => {
    return (
        <div className="flex flex-col lg:flex-row gap-8 h-full">
            <div className="flex-[3] bg-white rounded-30px shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Skill Network</h2>
                <SkillGraph />
            </div>
            <div className="flex-[1] bg-white rounded-24px shadow-sm p-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-gray-800">Skill Overview</h2>
                </div>
                <div className="flex border-b mb-4">
                    <button className="py-2 px-4 text-orange-accent border-b-2 border-orange-accent font-semibold">Skills</button>
                    <button className="py-2 px-4 text-gray-500 font-semibold">Learning Path</button>
                    <button className="py-2 px-4 text-gray-500 font-semibold">Competencies</button>
                </div>
                <div className="space-y-5">
                    {skillsData.map(skill => (
                        <div key={skill.name}>
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-medium text-gray-700">{skill.name}</span>
                                <span className="text-sm font-semibold text-gray-500">{skill.progress}%</span>
                            </div>
                            <ProgressBar progress={skill.progress} color={skill.color} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Skills;
