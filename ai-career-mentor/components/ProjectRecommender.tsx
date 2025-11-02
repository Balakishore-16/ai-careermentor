import React, { useState } from 'react';
import { DomainProfile, Project } from '../types';
import Card from './common/Card';
import { getMentorResponse } from '../services/geminiService';
import { CheckCircle } from './common/Icons';
import { MOCK_PROJECTS } from '../constants';

interface ProjectRecommenderProps {
  domainProfile: DomainProfile;
  onProjectCompleted: (project: Project) => void;
  userProjects: Project[];
}

const SkeletonLoader = () => (
  <div className="space-y-4">
    {[...Array(3)].map((_, i) => (
       <div key={i} className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg animate-pulse">
          <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-slate-300 dark:bg-slate-700 rounded w-full mb-3"></div>
          <div className="h-3 bg-slate-300 dark:bg-slate-700 rounded w-1/2"></div>
       </div>
    ))}
  </div>
);

const ProjectRecommender: React.FC<ProjectRecommenderProps> = ({ domainProfile, onProjectCompleted, userProjects }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getProjectSuggestions = async () => {
    setIsLoading(true);
    setError(null);
    const prompt = `Based on my profile (current domain: ${domainProfile.domainName}, skills: ${domainProfile.skills.map(s => s.name).join(', ')}), suggest 3 project ideas from beginner to advanced difficulty relevant to this domain. Format the response as a valid JSON array of objects only, where each object has "title", "description", "difficulty" ('Beginner', 'Intermediate', or 'Advanced'), and "skills" (an array of strings). Do not include any other text or markdown formatting. Example: [{"title": "...", "description": "...", "difficulty": "Beginner", "skills": ["Python", "Pandas"]}]`;
    
    try {
      const response = await getMentorResponse(prompt, [{sender: 'user', text: prompt, context: {domainName: domainProfile.domainName}}]);
      // Sanitize the response to extract JSON
      const jsonStringMatch = response.match(/(\[.*\])/s);
      if (jsonStringMatch) {
        const parsedProjects = JSON.parse(jsonStringMatch[0]);
        setProjects(parsedProjects.map((p: any, i: number) => ({ ...p, id: `proj-${Date.now()}-${i}`, xp: (i + 1) * 100 })));
      } else {
        throw new Error("No valid JSON array found in the AI response.");
      }
    } catch (e) {
      console.error("Failed to parse project suggestions, using fallback:", e);
      setError("AI suggestions failed. Displaying curated projects for your domain.");
      const fallbackProjects = MOCK_PROJECTS[domainProfile.domainName] || [];
      setProjects(fallbackProjects.map((p, i) => ({
          ...p,
          id: `fallback-${domainProfile.domainName}-${i}`,
          xp: (p.difficulty === 'Beginner' ? 100 : p.difficulty === 'Intermediate' ? 200 : 300),
      })));
    } finally {
      setIsLoading(false);
    }
  };
  
  // Clear projects when domain changes
  React.useEffect(() => {
    setProjects([]);
    setError(null);
  }, [domainProfile.domainName]);


  return (
    <Card title={`Project Recommender for ${domainProfile.domainName}`}>
      <div className="flex justify-center mb-6">
        <button
          onClick={getProjectSuggestions}
          disabled={isLoading}
          className="px-6 py-2 bg-gradient-to-r from-primary-600 to-secondary-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:from-primary-700 hover:to-secondary-600 transition-all transform hover:scale-105 disabled:bg-slate-400 disabled:from-slate-400 disabled:to-slate-500"
        >
          {isLoading ? 'Generating...' : 'Suggest New Projects'}
        </button>
      </div>
      
      {isLoading && <SkeletonLoader />}

      {!isLoading && projects.length === 0 && (
        <p className="text-center text-slate-400">Click the button to get personalized project suggestions for your domain!</p>
      )}

      {error && <p className="text-center text-sm text-yellow-500 mb-4">{error}</p>}

      <div className="space-y-4">
        {projects.map(project => {
          const isCompleted = userProjects.some(p => p.id === project.id);
          return (
            <div key={project.id} className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg animate-fade-in">
              <h4 className="font-bold text-slate-800 dark:text-slate-100">{project.title}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{project.description}</p>
              <div className="flex items-center justify-between mt-3">
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className={`px-2 py-1 rounded-full font-medium ${
                    project.difficulty === 'Beginner' ? 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300' :
                    project.difficulty === 'Intermediate' ? 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-300' :
                    'bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300'
                  }`}>{project.difficulty}</span>
                </div>
                {isCompleted ? (
                   <span className="flex items-center space-x-1.5 text-sm font-semibold text-primary-500 dark:text-primary-400">
                     <CheckCircle className="w-5 h-5" />
                     <span>Completed!</span>
                   </span>
                ) : (
                  <button 
                    onClick={() => onProjectCompleted(project)}
                    className="text-sm bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 px-3 py-1 rounded-md text-slate-800 dark:text-slate-200 transition-colors"
                  >
                    Mark as Done (+{project.xp} XP)
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  );
};

export default ProjectRecommender;
