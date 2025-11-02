import React, { useMemo, useState } from 'react';
import { User, DomainProfile } from '../types';
import Card from './common/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface AnalyticsDashboardProps {
  user: User;
}

const DomainAnalytics: React.FC<{profile: DomainProfile}> = ({ profile }) => {
    
    const roadmapProgressData = useMemo(() => 
        profile.roadmap.map(step => ({
            name: step.title,
            progress: profile.progress[step.id] || 0,
        }))
    , [profile]);

    const skillData = useMemo(() => 
        profile.skills.map(skill => ({
            subject: skill.name,
            A: skill.level,
            fullMark: 100
        }))
    , [profile]);

    const objectivesCompleted = useMemo(() =>
        profile.roadmap.reduce((total, step) => 
            total + step.learningObjectives.filter(obj => obj.completed).length
        , 0)
    , [profile]);

    return (
        <div className="space-y-6">
            <Card title={`Roadmap Progress: ${profile.domainName}`}>
                <div className="h-80 animate-fade-in">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={roadmapProgressData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'currentColor' }} interval={0} angle={-15} textAnchor="end" />
                    <YAxis tick={{ fontSize: 12, fill: 'currentColor' }} />
                    <Tooltip
                        contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', borderColor: '#334155', borderRadius: '0.5rem' }}
                        labelStyle={{ color: '#f1f5f9' }}
                    />
                    <Bar dataKey="progress" fill="#0ea5e9" />
                    </BarChart>
                </ResponsiveContainer>
                </div>
            </Card>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card title={`Skill Radar: ${profile.domainName}`}>
                    <div className="h-80 animate-fade-in" style={{animationDelay: '0.2s'}}>
                        <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                            <PolarGrid stroke="rgba(128, 128, 128, 0.2)"/>
                            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: 'currentColor' }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} />
                            <Radar name={profile.domainName} dataKey="A" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.6} />
                            <Tooltip contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', borderColor: '#334155', borderRadius: '0.5rem' }}/>
                        </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
                
                <Card title="Domain Metrics">
                    <div className="space-y-4 animate-fade-in" style={{animationDelay: '0.4s'}}>
                        <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg">
                            <p className="text-sm text-slate-500 dark:text-slate-400">Objectives Completed</p>
                            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{objectivesCompleted}</p>
                        </div>
                        <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg">
                            <p className="text-sm text-slate-500 dark:text-slate-400">Total Roadmap Steps</p>
                            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{profile.roadmap.length}</p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};


const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ user }) => {
    const [selectedDomain, setSelectedDomain] = useState<string>(user.activeDomain);
    const activeProfile = useMemo(() => user.domainProfiles.find(p => p.domainName === selectedDomain), [user, selectedDomain]);

    return (
        <div>
            <div className="mb-4">
                <label htmlFor="domain-select" className="sr-only">Select Domain</label>
                <select 
                    id="domain-select"
                    value={selectedDomain} 
                    onChange={(e) => setSelectedDomain(e.target.value)}
                    className="w-full md:w-1/3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                    {user.domainProfiles.map(profile => (
                        <option key={profile.domainName} value={profile.domainName}>
                            {profile.domainName}
                        </option>
                    ))}
                </select>
            </div>

            {activeProfile ? <DomainAnalytics profile={activeProfile} /> : <p>No domain selected.</p>}
        </div>
    );
};

export default AnalyticsDashboard;