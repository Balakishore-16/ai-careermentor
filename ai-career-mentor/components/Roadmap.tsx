import React, { useState, useMemo } from 'react';
import { DomainProfile, RoadmapStep, Course, Internship } from '../types';
import Card from './common/Card';
import { Check, CheckCircle, ExternalLink, ResourcesIcon, Briefcase } from './common/Icons';
import { MOCK_COURSES, MOCK_INTERNSHIPS } from '../constants';

interface RoadmapProps {
  domainProfile: DomainProfile;
  onUpdateRoadmap: (stepId: string, objectiveId: string) => void;
}

const ResourceItem: React.FC<{ item: Course | Internship, type: 'course' | 'internship' }> = ({ item, type }) => (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 bg-slate-100 dark:bg-slate-800/50 hover:bg-slate-200 dark:hover:bg-slate-700/50 rounded-lg transition-colors group">
        <div>
            <p className="font-semibold text-sm text-slate-800 dark:text-slate-200">{item.title}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
                {type === 'course' ? (item as Course).platform : (item as Internship).company}
            </p>
        </div>
        <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-primary-500 transition-colors" />
    </a>
);


const RoadmapStepItem: React.FC<{ 
    step: RoadmapStep; 
    progress: number; 
    isExpanded: boolean; 
    onToggle: () => void;
    onUpdate: (objectiveId: string) => void;
}> = ({ step, progress, isExpanded, onToggle, onUpdate }) => {

    const relatedContent = useMemo(() => {
        if (!isExpanded) return null;

        const allCourses = MOCK_COURSES.filter(course => 
            step.relatedTags.some(tag => course.tags.includes(tag.toLowerCase()))
        );
        const freeCourses = allCourses.filter(c => c.cost === 'Free').slice(0, 5);
        const paidCourses = allCourses.filter(c => c.cost === 'Paid').slice(0, 5);

        const relatedInternships = MOCK_INTERNSHIPS.filter(internship =>
            step.relatedTags.some(tag => internship.tags.includes(tag.toLowerCase()))
        ).slice(0, 3);

        return { freeCourses, paidCourses, relatedInternships };
    }, [isExpanded, step.relatedTags]);

    return (
        <div className="bg-slate-100 dark:bg-slate-800/50 rounded-lg mb-3 transition-all duration-300">
            <div className="p-4 cursor-pointer" onClick={onToggle}>
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-3 flex-1 min-w-0">
                         {progress === 100 ? 
                            <CheckCircle className="w-6 h-6 text-primary-500 flex-shrink-0" /> :
                            <div className="w-6 h-6 rounded-full border-2 border-primary-500 flex items-center justify-center text-primary-500 dark:text-primary-400 font-bold text-xs flex-shrink-0">
                                {progress}%
                            </div>
                         }
                        <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-slate-800 dark:text-slate-100 truncate">{step.title}</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{step.description}</p>
                        </div>
                    </div>
                    <svg className={`w-5 h-5 text-slate-400 transform transition-transform ml-2 ${isExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </div>
                <div className="pl-9">
                    <div className="flex-grow bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 mt-3">
                        <div className="bg-gradient-to-r from-secondary-400 to-primary-500 h-1.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>
            </div>
            {isExpanded && (
                <div className="px-4 pb-4 border-t border-slate-200 dark:border-slate-700 animate-fade-in">
                    {/* Checklist */}
                    <h5 className="text-sm font-bold mt-4 mb-2 text-slate-600 dark:text-slate-300">Start Learning - Checklist:</h5>
                    <div className="space-y-2 mb-6">
                        {step.learningObjectives.map(obj => (
                             <label key={obj.id} className="flex items-center space-x-3 p-2 rounded-md cursor-pointer">
                                <input type="checkbox" checked={obj.completed} onChange={() => onUpdate(obj.id)} className="hidden peer" />
                                <div className={`w-5 h-5 border-2 rounded-md flex-shrink-0 flex items-center justify-center transition-all duration-300 peer-checked:bg-primary-500 peer-checked:border-primary-500 border-slate-400`}>
                                    <Check className={`w-3.5 h-3.5 text-white transition-transform duration-300 transform scale-0 peer-checked:scale-100`} />
                                </div>
                                <span className={`text-sm ${obj.completed ? 'line-through text-slate-500' : 'text-slate-700 dark:text-slate-300'}`}>{obj.text}</span>
                            </label>
                        ))}
                    </div>

                    {/* Resources */}
                    {relatedContent && (relatedContent.freeCourses.length > 0 || relatedContent.paidCourses.length > 0) && (
                        <>
                            <h5 className="text-sm font-bold mt-4 mb-2 text-slate-600 dark:text-slate-300 flex items-center gap-2"><ResourcesIcon className="w-4 h-4" /> Learning Resources</h5>
                            {relatedContent.freeCourses.length > 0 && (
                                <div className="mb-4">
                                    <h6 className="text-xs font-semibold text-green-600 dark:text-green-400 mb-2">FREE</h6>
                                    <div className="space-y-2">
                                        {relatedContent.freeCourses.map(course => <ResourceItem key={course.id} item={course} type="course" />)}
                                    </div>
                                </div>
                            )}
                            {relatedContent.paidCourses.length > 0 && (
                                <div>
                                    <h6 className="text-xs font-semibold text-rose-600 dark:text-rose-400 mb-2">PAID</h6>
                                    <div className="space-y-2">
                                        {relatedContent.paidCourses.map(course => <ResourceItem key={course.id} item={course} type="course" />)}
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                    {/* Internships */}
                    {relatedContent && relatedContent.relatedInternships.length > 0 && (
                        <>
                             <h5 className="text-sm font-bold mt-6 mb-2 text-slate-600 dark:text-slate-300 flex items-center gap-2"><Briefcase className="w-4 h-4"/> Internship Opportunities</h5>
                             <div className="space-y-2">
                                {relatedContent.relatedInternships.map(internship => <ResourceItem key={internship.id} item={internship} type="internship" />)}
                             </div>
                        </>
                    )}

                </div>
            )}
        </div>
    );
};

const Roadmap: React.FC<RoadmapProps> = ({ domainProfile, onUpdateRoadmap }) => {
  const [expandedStep, setExpandedStep] = useState<string | null>(domainProfile.roadmap[0]?.id || null);

  const toggleStep = (stepId: string) => {
    setExpandedStep(prev => (prev === stepId ? null : stepId));
  };
  
  const groupedRoadmap = useMemo(() => {
    return domainProfile.roadmap.reduce((acc, step) => {
      const level = step.level || 'Beginner';
      if (!acc[level]) {
        acc[level] = [];
      }
      acc[level].push(step);
      return acc;
    }, {} as Record<string, RoadmapStep[]>);
  }, [domainProfile.roadmap]);

  const levels: ('Beginner' | 'Intermediate' | 'Advanced')[] = ['Beginner', 'Intermediate', 'Advanced'];
  
  return (
    <Card title={`${domainProfile.domainName} Roadmap`}>
        <div className="space-y-6">
           {levels.map((level, index) => (
               groupedRoadmap[level] && (
                <div key={level} className="animate-slide-in-up" style={{ animationDelay: `${index * 100}ms`}}>
                    <h3 className="inline-block px-3 py-1 text-sm font-bold text-secondary-700 dark:text-secondary-200 bg-secondary-500/10 dark:bg-secondary-500/20 rounded-full mb-3">{level}</h3>
                    {groupedRoadmap[level].map(step => (
                        <RoadmapStepItem 
                            key={step.id}
                            step={step}
                            progress={domainProfile.progress[step.id] || 0}
                            isExpanded={expandedStep === step.id}
                            onToggle={() => toggleStep(step.id)}
                            onUpdate={(objectiveId) => onUpdateRoadmap(step.id, objectiveId)}
                        />
                    ))}
                </div>
               )
           ))}
        </div>
    </Card>
  );
};

export default Roadmap;