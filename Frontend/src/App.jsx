import React, { useState, useEffect } from 'react';
import { Sun, Moon, Sparkles, TrendingUp, Microscope, Target, Users, Menu, X, Zap, Brain, BarChart3 } from 'lucide-react';

// Mock Components (replace with actual imports)
const TrendDiscovery = ({ onTopicSelect }) => (
  <div className="space-y-4">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {['AI Video Editing', 'Sustainable Fashion', 'Web3 Gaming', 'Mental Health Tech'].map((trend, i) => (
        <div 
          key={i}
          onClick={() => onTopicSelect?.(trend)}
          className="group p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 hover:border-pink-400 transition-all cursor-pointer hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/30"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-2xl shadow-lg">
              🔥
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg text-gray-800">{trend}</h3>
              <p className="text-sm text-purple-600 font-semibold">+{Math.floor(Math.random() * 50 + 20)}% growth</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-700 font-medium">Engagement: High 📈</span>
            <span className="text-pink-600 font-bold group-hover:translate-x-1 transition-transform">View →</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ContentAnalyzer = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[
        { label: 'Avg. Engagement', value: '8.7%', trend: '+12%', color: 'from-blue-400 to-cyan-400' },
        { label: 'Viral Score', value: '94/100', trend: '+8%', color: 'from-purple-400 to-pink-400' },
        { label: 'CTR', value: '4.2%', trend: '+15%', color: 'from-orange-400 to-yellow-400' }
      ].map((stat, i) => (
        <div key={i} className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/20">
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">{stat.label}</div>
          <div className="flex items-baseline justify-between">
            <div className={`text-3xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
              {stat.value}
            </div>
            <div className="text-green-500 text-sm font-bold">{stat.trend}</div>
          </div>
        </div>
      ))}
    </div>
    <div className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/20">
      <h3 className="font-bold text-gray-800 dark:text-white mb-4">Performance Timeline</h3>
      <div className="h-48 flex items-end justify-between gap-2">
        {[40, 65, 55, 80, 75, 90, 85, 95].map((height, i) => (
          <div key={i} className="flex-1 bg-gradient-to-t from-purple-500 to-pink-400 rounded-t-lg transition-all hover:opacity-80" style={{ height: `${height}%` }}></div>
        ))}
      </div>
    </div>
  </div>
);

const StrategyGenerator = ({ selectedFocus }) => (
  <div className="space-y-6">
    {selectedFocus && (
      <div className="p-4 rounded-2xl bg-gradient-to-r from-green-400/20 to-emerald-400/20 border border-green-400/30 flex items-center gap-3">
        <Sparkles className="w-6 h-6 text-green-500" />
        <div>
          <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Generating strategy for:</div>
          <div className="text-lg font-bold text-green-600 dark:text-green-400">"{selectedFocus}"</div>
        </div>
      </div>
    )}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {['Week 1-7: Foundation', 'Week 8-14: Growth', 'Week 15-21: Scale', 'Week 22-30: Optimize'].map((phase, i) => (
        <div key={i} className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/20 hover:border-blue-400/50 transition-all">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white font-bold shadow-lg">
              {i + 1}
            </div>
            <h3 className="font-bold text-gray-800 dark:text-white">{phase}</h3>
          </div>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
              Create {3 + i} cornerstone posts
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
              Engage with {10 + i * 5} communities
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-pink-400"></div>
              Target growth: +{15 + i * 10}%
            </li>
          </ul>
        </div>
      ))}
    </div>
  </div>
);

const CompetitorTracker = () => (
  <div className="space-y-6">
    {['TechVision AI', 'ContentPro Labs', 'StrategyHub'].map((competitor, i) => (
      <div key={i} className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/20 hover:border-teal-400/50 transition-all">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-400 to-cyan-400 flex items-center justify-center text-2xl shadow-lg">
              {competitor.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-800 dark:text-white">{competitor}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{(Math.random() * 50 + 20).toFixed(1)}K followers</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              {(85 - i * 5)}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Activity Score</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-sm font-bold text-gray-800 dark:text-white">{(Math.random() * 10 + 5).toFixed(1)}%</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Engagement</div>
          </div>
          <div>
            <div className="text-sm font-bold text-gray-800 dark:text-white">{Math.floor(Math.random() * 20 + 10)}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Posts/Week</div>
          </div>
          <div>
            <div className="text-sm font-bold text-gray-800 dark:text-white">{(Math.random() * 5 + 2).toFixed(1)}K</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Avg Views</div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

function App() {
  const [activeTab, setActiveTab] = useState('trends');
  const [selectedFocus, setSelectedFocus] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const tabs = [
    { 
      id: 'trends', 
      label: 'Trend Discovery', 
      icon: TrendingUp,
      gradient: 'from-orange-400 to-pink-500',
      description: 'Discover what\'s trending across platforms',
      emoji: '🔥'
    },
    { 
      id: 'analyze', 
      label: 'Content Analyzer', 
      icon: Microscope,
      gradient: 'from-purple-400 to-indigo-500',
      description: 'Deep dive into content performance',
      emoji: '🔬'
    },
    { 
      id: 'strategy', 
      label: 'Strategy Generator', 
      icon: Target,
      gradient: 'from-blue-400 to-cyan-500',
      description: 'AI-powered content calendars',
      emoji: '🎯'
    },
    { 
      id: 'competitors', 
      label: 'Competitor Intel', 
      icon: Users,
      gradient: 'from-green-400 to-teal-500',
      description: 'Track competitive landscape',
      emoji: '🕵️'
    }
  ];

  const handleTopicSelect = (topic) => {
    setSelectedFocus(topic);
    setActiveTab('strategy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeTabData = tabs.find(t => t.id === activeTab);
  const Icon = activeTabData.icon;

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      darkMode 
        ? 'bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950' 
        : 'bg-gradient-to-br from-rose-100 via-purple-100 to-cyan-100'
    }`}>
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full mix-blend-normal opacity-40 filter blur-3xl animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mix-blend-normal opacity-40 filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full mix-blend-normal opacity-40 filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-2xl shadow-2xl shadow-purple-500/20' 
          : 'bg-white/70 backdrop-blur-xl'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <div className="relative w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
                  AI Strategy Engine
                </h1>
                <p className="text-xs text-gray-600">Powered by Intelligence</p>
              </div>
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 border-2 border-purple-300 hover:border-purple-500 flex items-center justify-center transition-all hover:scale-110 shadow-lg"
              >
                {darkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-purple-600" />}
              </button>
              <button className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white font-bold shadow-xl shadow-purple-500/50 hover:shadow-2xl hover:shadow-pink-500/50 transition-all hover:scale-105">
                Get Started
              </button>
            </div>

            {/* Mobile Menu */}
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden w-11 h-11 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 border-2 border-purple-300 flex items-center justify-center"
            >
              {sidebarOpen ? <X className="w-5 h-5 text-purple-600" /> : <Menu className="w-5 h-5 text-purple-600" />}
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-200 to-pink-200 border-2 border-purple-400 backdrop-blur-xl mb-4">
            <Zap className="w-4 h-4 text-purple-700" />
            <span className="text-sm font-semibold text-purple-800">AI-Powered Insights</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent drop-shadow-lg">
              Transform Data Into
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-700 bg-clip-text text-transparent drop-shadow-lg">
              Viral Strategies
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto font-medium">
            Harness the power of AI to discover trends, analyze content, and build winning strategies
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {tabs.map((tab) => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`group relative p-6 rounded-2xl transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-white shadow-2xl shadow-purple-500/30 scale-105 border-4 border-purple-500'
                    : 'bg-white/60 backdrop-blur-xl border-2 border-purple-200 hover:border-purple-400 hover:scale-102 hover:shadow-xl'
                }`}
              >
                {activeTab === tab.id && (
                  <div className={`absolute inset-0 bg-gradient-to-r ${tab.gradient} opacity-20 rounded-2xl animate-pulse`}></div>
                )}
                
                <div className="relative space-y-3">
                  <div className="flex items-center justify-between">
                    <TabIcon className={`w-8 h-8 ${
                      activeTab === tab.id 
                        ? 'text-purple-600' 
                        : 'text-gray-500'
                    } group-hover:scale-110 transition-transform`} />
                    <span className="text-3xl group-hover:scale-110 group-hover:rotate-12 transition-all">
                      {tab.emoji}
                    </span>
                  </div>
                  <div>
                    <h3 className={`font-bold text-left mb-1 ${
                      activeTab === tab.id 
                        ? 'bg-gradient-to-r ' + tab.gradient + ' bg-clip-text text-transparent' 
                        : 'text-gray-800'
                    }`}>
                      {tab.label}
                    </h3>
                    <p className="text-xs text-left text-gray-600">
                      {tab.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="space-y-6">
          {/* Active Tab Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className={`p-4 rounded-2xl bg-gradient-to-r ${activeTabData.gradient} shadow-2xl border-2 border-white`}>
              <Icon className="w-8 h-8 text-white drop-shadow-lg" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-gray-800">
                {activeTabData.label}
              </h2>
              <p className="text-gray-600 font-medium">
                {activeTabData.description}
              </p>
            </div>
          </div>

          {/* Content Card */}
          <div className="p-8 rounded-3xl bg-white/80 backdrop-blur-2xl border-2 border-purple-200 shadow-2xl shadow-purple-500/20">
            {activeTab === 'trends' && <TrendDiscovery onTopicSelect={handleTopicSelect} />}
            {activeTab === 'analyze' && <ContentAnalyzer />}
            {activeTab === 'strategy' && <StrategyGenerator selectedFocus={selectedFocus} />}
            {activeTab === 'competitors' && <CompetitorTracker />}
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {[
            { icon: Zap, title: 'Real-Time Data', desc: 'Live trends from YouTube, Reddit, and more', color: 'from-yellow-400 to-orange-500' },
            { icon: Brain, title: 'AI-Powered', desc: 'Advanced analysis and strategy generation', color: 'from-purple-400 to-pink-500' },
            { icon: BarChart3, title: 'Visual Analytics', desc: 'Beautiful charts and competitor insights', color: 'from-cyan-400 to-blue-500' }
          ].map((feature, i) => (
            <div key={i} className="group p-6 rounded-2xl bg-white/70 backdrop-blur-xl border-2 border-purple-200 hover:border-purple-500 transition-all hover:scale-105 shadow-xl hover:shadow-2xl">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-xl group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-20 pb-8 text-center">
        <div className="text-gray-700 space-y-2">
          <p className="font-bold text-lg bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Powered by AI • Real-time Platform Data ⚡
          </p>
          <p className="text-sm">© 2025 AI Content Strategy Engine. Transform your content game. ✨</p>
        </div>
      </footer>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .scale-102 {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
}

export default App;