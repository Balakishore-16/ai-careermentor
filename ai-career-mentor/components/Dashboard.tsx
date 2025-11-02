import React from 'react';
import { User, View, DomainProfile, Project } from '../types';
import ChatMentor from './ChatMentor';
import Roadmap from './Roadmap';
import ProjectRecommender from './ProjectRecommender';
import ProductivityHub from './ProductivityHub';
import AnalyticsDashboard from './AnalyticsDashboard';
import AnalyticsSummary from './AnalyticsSummary';
import { SparkleIcon } from './common/Icons';

interface DashboardProps {
  user: User;
  activeDomain: DomainProfile;
  view: View;
  onUpdateRoadmap: (stepId: string, objectiveId: string) => void;
  onProjectCompleted: (project: Project) => void;
}

const WelcomeHeader: React.FC<{ name: string, domain: string }> = ({ name, domain }) => (
  <div className="mb-6">
    <h1 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
      Welcome back, {name}! <SparkleIcon className="w-8 h-8 text-primary-500" />
    </h1>
    <p className="text-slate-500 dark:text-slate-400 mt-1">Focusing on your <span className="font-semibold text-primary-500 dark:text-primary-400">{domain}</span> roadmap today.</p>
  </div>
);

const ViewRenderer: React.FC<DashboardProps> = ({ user, activeDomain, view, onUpdateRoadmap, onProjectCompleted }) => {
  switch (view) {
    case View.Roadmap:
      return <Roadmap domainProfile={activeDomain} onUpdateRoadmap={onUpdateRoadmap} />;
    case View.Projects:
      return <ProjectRecommender domainProfile={activeDomain} onProjectCompleted={onProjectCompleted} userProjects={user.completed_projects} />;
    case View.Productivity:
      return <ProductivityHub />;
    case View.Analytics:
      return <AnalyticsDashboard user={user} />;
    case View.Dashboard:
    default:
      return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 animate-slide-in-up" style={{ animationDelay: '100ms' }}>
            <ChatMentor domainName={activeDomain.domainName} />
          </div>
          <div className="space-y-6">
            <div className="animate-slide-in-up" style={{ animationDelay: '200ms' }}>
              <AnalyticsSummary user={user} />
            </div>
            <div className="animate-slide-in-up" style={{ animationDelay: '300ms' }}>
              <ProductivityHub />
            </div>
          </div>
        </div>
      );
  }
};

const Dashboard: React.FC<DashboardProps> = (props) => {
  return (
    <div className="w-full h-full animate-fade-in">
      <WelcomeHeader name={props.user.name.split(' ')[0]} domain={props.activeDomain.domainName} />
      <ViewRenderer {...props} />
    </div>
  );
};

export default Dashboard;