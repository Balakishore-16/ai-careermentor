import React, { useState } from 'react';
import { DomainProfile } from '../types';
import { generateRoadmapAndSkills } from '../services/geminiService';
import { Bot } from './common/Icons';
import { DOMAIN_OPTIONS } from '../constants';


interface OnboardingProps {
  onComplete: (domainProfile: DomainProfile, basicInfo: { name: string, college: string, stage: string }) => void;
  existingUserInfo?: { name: string, college: string, stage: string };
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, existingUserInfo }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formState, setFormState] = useState({
    name: existingUserInfo?.name || '',
    college: existingUserInfo?.college || '',
    stage: existingUserInfo?.stage || '',
    domain: '',
    currentSkills: '',
    interestedSkills: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };
  
  const commonInputClasses = "mt-1 block w-full px-4 py-3 bg-slate-100 border border-slate-300 rounded-lg shadow-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.domain) {
        setError("Please select a domain to get started.");
        return;
    }
    setIsLoading(true);
    setError(null);

    try {
      const { roadmap, skills } = await generateRoadmapAndSkills(
        formState.domain,
        formState.currentSkills,
        formState.interestedSkills,
        formState.stage
      );

      const newDomainProfile: DomainProfile = {
        domainName: formState.domain,
        roadmap,
        skills,
        progress: roadmap.reduce((acc, step) => ({ ...acc, [step.id]: 0 }), {}),
      };

      onComplete(newDomainProfile, { name: formState.name, college: formState.college, stage: formState.stage });

    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
      setIsLoading(false);
    }
  };

  const renderForm = () => (
     <form onSubmit={handleSubmit} className="space-y-4">
        {!existingUserInfo && (
          <>
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                <input type="text" name="name" id="name" value={formState.name} onChange={handleChange} required className={commonInputClasses} placeholder="e.g., Ada Lovelace" />
            </div>
            <div>
                <label htmlFor="college" className="block text-sm font-medium text-slate-700 dark:text-slate-300">College/University</label>
                <input type="text" name="college" id="college" value={formState.college} onChange={handleChange} required className={commonInputClasses} placeholder="e.g., University of Cambridge" />
            </div>
            <div>
                <label htmlFor="stage" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Your Current Stage</label>
                <select name="stage" id="stage" value={formState.stage} onChange={handleChange} required className={commonInputClasses}>
                  <option value="">Select Stage</option>
                  <option value="School Student">School Student</option>
                  <option value="College Freshman/Sophomore">College Freshman/Sophomore</option>
                  <option value="College Junior/Senior">College Junior/Senior</option>
                  <option value="Graduate">Graduate Student</option>
                  <option value="Professional">Professional</option>
                </select>
            </div>
          </>
        )}
        <div>
            <label htmlFor="domain" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Choose Your Domain</label>
            <select name="domain" id="domain" value={formState.domain} onChange={handleChange} required className={commonInputClasses}>
              <option value="">Select a domain...</option>
              {DOMAIN_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
        </div>
        <div>
            <label htmlFor="currentSkills" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Your Current Skills</label>
            <textarea name="currentSkills" id="currentSkills" value={formState.currentSkills} onChange={handleChange} required className={`${commonInputClasses} h-20`} placeholder="e.g., Python (Intermediate), Basic HTML/CSS, Git" />
        </div>
        <div>
            <label htmlFor="interestedSkills" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Skills You Want to Learn</label>
            <textarea name="interestedSkills" id="interestedSkills" value={formState.interestedSkills} onChange={handleChange} required className={`${commonInputClasses} h-20`} placeholder="e.g., React, TensorFlow, AWS, SQL" />
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-transform transform hover:scale-105 disabled:bg-slate-400">
            {isLoading ? 'Generating...' : (existingUserInfo ? 'Generate New Roadmap' : 'Generate My Roadmap')}
        </button>
    </form>
  );
  
  const renderLoading = () => (
    <div className="text-center flex flex-col items-center justify-center h-64">
        <Bot className="w-16 h-16 text-primary-500 animate-bounce"/>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-4">Crafting Your Future...</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Our AI is analyzing your profile to build a personalized career roadmap just for you. This might take a moment.</p>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-slate-900 p-4">
      <div className="w-full max-w-lg bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 animate-fade-in border dark:border-slate-700">
        <h1 className="text-3xl font-bold text-center text-slate-800 dark:text-white mb-2">
            {existingUserInfo ? 'Start a New Path' : 'Welcome to AI Mentor'}
        </h1>
        <p className="text-center text-slate-500 dark:text-slate-400 mb-8">
            {existingUserInfo ? 'Choose a new domain to expand your skills.' : "Let's get your personalized career path set up."}
        </p>
        {isLoading ? renderLoading() : renderForm()}
      </div>
    </div>
  );
};

export default Onboarding;