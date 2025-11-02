import React, { useState, useEffect, useMemo } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import { User, View, DomainProfile, Project } from './types';
import { 
  Sun, Moon, Plus, DashboardIcon, RoadmapIcon, 
  ProjectsIcon, ProductivityIcon, AnalyticsIcon 
} from './components/common/Icons';

type AppState = 'login' | 'onboarding' | 'dashboard';

function App() {
  const [appState, setAppState] = useState<AppState>('login');
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<View>(View.Dashboard);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
             (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleLoginSuccess = () => {
    setAppState('onboarding');
  };

  const handleOnboardingComplete = (domainProfile: DomainProfile, basicInfo: { name: string, college: string, stage: string }) => {
    if (user) {
      const updatedUser: User = {
        ...user,
        domainProfiles: [...user.domainProfiles, domainProfile],
        activeDomain: domainProfile.domainName,
      };
      setUser(updatedUser);
    } else {
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: basicInfo.name,
        college: basicInfo.college,
        stage: basicInfo.stage,
        domainProfiles: [domainProfile],
        activeDomain: domainProfile.domainName,
        completed_projects: [],
        xp_points: 0,
      };
      setUser(newUser);
    }
    setAppState('dashboard');
    setView(View.Roadmap);
  };

  const handleRoadmapUpdate = (stepId: string, objectiveId: string) => {
    if (!user) return;
  
    let xpGained = 0;
    const updatedUser = JSON.parse(JSON.stringify(user));
    const activeProfile = updatedUser.domainProfiles.find((p: DomainProfile) => p.domainName === user.activeDomain);
    if (!activeProfile) return;

    const step = activeProfile.roadmap.find((s: any) => s.id === stepId);
    if (!step) return;
  
    const objective = step.learningObjectives.find((o: any) => o.id === objectiveId);
    if (!objective) return;
  
    // Only add XP if the objective is being completed, not un-completed
    if (!objective.completed) {
      xpGained = 10;
    }
    objective.completed = !objective.completed;
    
    // If being un-completed, subtract XP
    if (!objective.completed && updatedUser.xp_points >= 10) {
      xpGained = -10;
    }
  
    const completedCount = step.learningObjectives.filter((o: any) => o.completed).length;
    const totalCount = step.learningObjectives.length;
    activeProfile.progress[stepId] = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  
    updatedUser.xp_points += xpGained;
    setUser(updatedUser);
  };
  
  const handleProjectCompleted = (project: Project) => {
    if (!user) return;
    // Avoid adding duplicate projects
    if (user.completed_projects.some(p => p.id === project.id)) return;

    const updatedUser = {
      ...user,
      completed_projects: [...user.completed_projects, project],
      xp_points: user.xp_points + project.xp,
    };
    setUser(updatedUser);
  }

  const handleDomainChange = (domainName: string) => {
    if (user) {
      setUser({ ...user, activeDomain: domainName });
      setView(View.Dashboard); // Reset to dashboard view on domain change
    }
  };

  const handleAddNewDomain = () => {
    setAppState('onboarding');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const navItems = useMemo(() => [
    { id: View.Dashboard, label: 'Dashboard', icon: <DashboardIcon className="w-5 h-5"/> },
    { id: View.Roadmap, label: 'Roadmap', icon: <RoadmapIcon className="w-5 h-5"/> },
    { id: View.Projects, label: 'Projects', icon: <ProjectsIcon className="w-5 h-5"/> },
    { id: View.Productivity, label: 'Productivity', icon: <ProductivityIcon className="w-5 h-5"/> },
    { id: View.Analytics, label: 'Analytics', icon: <AnalyticsIcon className="w-5 h-5"/> },
  ], []);
  
  const activeDomainProfile = useMemo(() => {
    return user?.domainProfiles.find(p => p.domainName === user.activeDomain);
  }, [user]);

  const xpLevelInfo = useMemo(() => {
    if (!user) return { level: 0, progress: 0 };
    const level = Math.floor(user.xp_points / 100);
    const progress = (user.xp_points % 100);
    return { level, progress };
  }, [user?.xp_points]);


  if (appState === 'login') {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }
  
  if (appState === 'onboarding') {
    // Pass existing basic info if user wants to add a new domain
    const basicInfo = user ? { name: user.name, college: user.college, stage: user.stage } : undefined;
    return <Onboarding onComplete={handleOnboardingComplete} existingUserInfo={basicInfo} />;
  }

  if (appState === 'dashboard' && user && activeDomainProfile) {
    return (
      <div className="flex h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
        <aside className="w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 to-primary-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {user.name.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-sm text-slate-900 dark:text-white">{user.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{user.stage}</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="font-semibold text-slate-600 dark:text-slate-300">Level {xpLevelInfo.level}</span>
                <span className="font-bold text-primary-600 dark:text-primary-400">{user.xp_points} XP</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
                <div className="bg-gradient-to-r from-secondary-400 to-primary-500 h-1.5 rounded-full" style={{ width: `${xpLevelInfo.progress}%` }}></div>
              </div>
            </div>
          </div>
          <nav className="flex-1 p-2 space-y-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                  view === item.id 
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg' 
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <span className={`transition-transform duration-300 ${view === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
          
          <div className="p-2 border-t border-slate-200 dark:border-slate-700">
             <h4 className="px-2 pt-2 pb-1 text-xs font-semibold text-slate-400 uppercase tracking-wider">My Domains</h4>
             <div className="space-y-1">
                {user.domainProfiles.map(profile => (
                    <button
                        key={profile.domainName}
                        onClick={() => handleDomainChange(profile.domainName)}
                        className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors duration-200 ${user.activeDomain === profile.domainName ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-700'}`}
                    >
                       {profile.domainName}
                    </button>
                ))}
             </div>
             <button onClick={handleAddNewDomain} className="w-full flex items-center space-x-2 mt-2 px-3 py-2 text-sm rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-200">
                <Plus className="w-4 h-4" />
                <span>Start New Domain</span>
            </button>
          </div>

          <div className="p-4 border-t border-slate-200 dark:border-slate-700">
            <button onClick={toggleDarkMode} className="w-full flex justify-center items-center p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
              {darkMode ? <Sun className="w-6 h-6 text-yellow-400"/> : <Moon className="w-6 h-6 text-slate-700" />}
            </button>
          </div>
        </aside>
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <Dashboard 
            key={view} 
            user={user} 
            activeDomain={activeDomainProfile} 
            view={view} 
            onUpdateRoadmap={handleRoadmapUpdate}
            onProjectCompleted={handleProjectCompleted}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-screen bg-slate-900">
      <div className="text-2xl font-semibold text-white">Loading Mentor...</div>
    </div>
  );
}

export default App;