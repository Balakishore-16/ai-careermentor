import React, { useMemo } from 'react';
import { User } from '../types';
import Card from './common/Card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface AnalyticsSummaryProps {
  user: User;
}

const AnalyticsSummary: React.FC<AnalyticsSummaryProps> = ({ user }) => {

  const overallProgressData = useMemo(() => {
    return user.domainProfiles.map(profile => {
      // Fix: Add explicit types for accumulator and current value in reduce to prevent type inference issues.
      const totalProgress = Object.values(profile.progress).reduce((sum: number, current: number) => sum + current, 0);
      const totalSteps = Object.keys(profile.progress).length;
      const averageProgress = totalSteps > 0 ? totalProgress / totalSteps : 0;
      return {
        name: profile.domainName.split(' ')[0], // Shorten name for chart
        Progress: Math.round(averageProgress),
      };
    });
  }, [user.domainProfiles]);

  const totalObjectivesCompleted = useMemo(() => {
    return user.domainProfiles.reduce((total, profile) => {
        return total + profile.roadmap.reduce((profileTotal, step) => {
            return profileTotal + step.learningObjectives.filter(obj => obj.completed).length;
        }, 0);
    }, 0);
  }, [user.domainProfiles]);

  return (
    <Card title="Overall Progress">
      <div className="h-40 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={overallProgressData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: 'currentColor' }} />
            <YAxis type="category" dataKey="name" width={60} tick={{ fontSize: 10, fill: 'currentColor' }} />
            <Tooltip
              cursor={{ fill: 'rgba(128, 128, 128, 0.1)' }}
              contentStyle={{
                backgroundColor: 'rgba(30, 41, 59, 0.9)',
                borderColor: '#334155',
                borderRadius: '0.5rem',
              }}
              labelStyle={{ color: '#f1f5f9' }}
            />
            <Bar dataKey="Progress" fill="#0ea5e9" background={{ fill: 'rgba(203, 213, 225, 0.2)' }} barSize={15} radius={[0, 5, 5, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-2 text-center text-slate-600 dark:text-slate-300">
        <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Domains</p>
            <p className="text-lg font-bold text-slate-800 dark:text-slate-100">{user.domainProfiles.length}</p>
        </div>
        <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Tasks Done</p>
            <p className="text-lg font-bold text-slate-800 dark:text-slate-100">{totalObjectivesCompleted}</p>
        </div>
      </div>
    </Card>
  );
};

export default AnalyticsSummary;