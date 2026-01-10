import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, LineChart, Line, CartesianGrid, Legend } from 'recharts';
import { Search, AlertTriangle, CheckCircle, MessageSquare, TrendingUp, Flag, Copy, ExternalLink, Hash, Youtube, Moon, Sun, Activity, Brain, Shield, Zap, Database, Clock, Users, Eye, Download, Filter, ChevronDown, ChevronUp } from 'lucide-react';

// Dark Mode Context
const DarkModeContext = React.createContext();

const DarkModeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setIsDarkMode(systemPrefersDark);
}, []);

 useEffect(() => {
  if (isDarkMode) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <DarkModeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};

const DarkModeToggle = () => {
  const { isDarkMode, toggleDarkMode } = React.useContext(DarkModeContext);

  return (
    <button
      onClick={toggleDarkMode}
      className={`fixed top-6 right-6 z-50 p-3 rounded-xl transition-all duration-500 backdrop-blur-md ${
        isDarkMode 
          ? 'bg-gray-800/90 text-yellow-400 hover:bg-gray-700 shadow-2xl shadow-yellow-500/20 border border-gray-700' 
          : 'bg-white/90 text-gray-800 hover:bg-gray-50 shadow-2xl shadow-gray-400/30 border border-gray-200'
      }`}
    >
      {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
};

// Processing Steps Component
const ProcessingSteps = ({ currentStep, isDarkMode }) => {
  const steps = [
    { icon: Database, label: 'Fetching Data', step: 1 },
    { icon: Brain, label: 'ML Analysis', step: 2 },
    { icon: Filter, label: 'Filtering Results', step: 3 },
    { icon: CheckCircle, label: 'Complete', step: 4 }
  ];

  return (
    <div className={`rounded-xl border p-6 backdrop-blur-sm ${
      isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white/50 border-gray-200'
    }`}>
      <div className="flex justify-between items-center">
        {steps.map((item, idx) => {
          const Icon = item.icon;
          const isActive = currentStep >= item.step;
          const isCurrent = currentStep === item.step;
          
          return (
            <React.Fragment key={idx}>
              <div className="flex flex-col items-center gap-2">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 ${
                  isActive 
                    ? (isDarkMode ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50' : 'bg-blue-500 text-white shadow-lg shadow-blue-400/50')
                    : (isDarkMode ? 'bg-gray-700 text-gray-500' : 'bg-gray-200 text-gray-400')
                } ${isCurrent ? 'scale-110 animate-pulse' : ''}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <span className={`text-sm font-medium ${
                  isActive 
                    ? (isDarkMode ? 'text-blue-400' : 'text-blue-600')
                    : (isDarkMode ? 'text-gray-500' : 'text-gray-400')
                }`}>
                  {item.label}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-4 rounded transition-all duration-500 ${
                  currentStep > item.step
                    ? (isDarkMode ? 'bg-blue-600' : 'bg-blue-500')
                    : (isDarkMode ? 'bg-gray-700' : 'bg-gray-300')
                }`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

// Stats Dashboard Component
const StatsDashboard = ({ stats, isDarkMode }) => {
  const items = [
    { icon: Eye, label: 'Total Analyzed', value: stats.total, color: 'blue' },
    { icon: Shield, label: 'Safe Content', value: stats.safe, color: 'green' },
    { icon: AlertTriangle, label: 'Flagged', value: stats.flagged, color: 'red' },
    { icon: Activity, label: 'Accuracy', value: `${stats.accuracy}%`, color: 'purple' }
  ];

  const colorMap = {
    blue: isDarkMode ? 'from-blue-600 to-blue-700' : 'from-blue-500 to-blue-600',
    green: isDarkMode ? 'from-green-600 to-green-700' : 'from-green-500 to-green-600',
    red: isDarkMode ? 'from-red-600 to-red-700' : 'from-red-500 to-red-600',
    purple: isDarkMode ? 'from-purple-600 to-purple-700' : 'from-purple-500 to-purple-600'
  };

  return (
    <div className="grid grid-cols-4 gap-4 mb-8">
      {items.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div key={idx} className={`rounded-xl border backdrop-blur-sm overflow-hidden ${
            isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white/50 border-gray-200'
          }`}>
            <div className={`bg-gradient-to-r ${colorMap[item.color]} p-4`}>
              <Icon className="w-8 h-8 text-white opacity-80" />
            </div>
            <div className="p-4">
              <p className={`text-sm font-medium mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {item.label}
              </p>
              <p className={`text-3xl font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                {item.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Enhanced Comment Card
const CommentCard = ({ comment, index, platform, source, isDarkMode }) => {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleCopy = async () => {
    const text = `${platform === 'twitter' ? 'Tweet' : 'Comment'} by @${comment.author}\n\n"${comment.text}"`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shouldTruncate = comment.text.length > 200;
  const displayText = expanded || !shouldTruncate ? comment.text : `${comment.text.substring(0, 200)}...`;

  return (
    <div className={`rounded-xl border p-5 transition-all duration-300 hover:shadow-xl ${
      isDarkMode 
        ? 'bg-gradient-to-br from-red-900/20 to-orange-900/20 border-red-700/50 hover:border-red-600' 
        : 'bg-gradient-to-br from-red-50 to-orange-50 border-red-200 hover:border-red-300'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
            isDarkMode ? 'bg-red-900 text-red-300' : 'bg-red-100 text-red-700'
          }`}>
            {comment.author[0].toUpperCase()}
          </div>
          <div>
            <p className={`font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>
              @{comment.author}
            </p>
            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {formatDate(comment.published_at)}
            </p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className={`p-2 rounded-lg transition-all ${
              isDarkMode 
                ? 'hover:bg-gray-700 text-gray-400 hover:text-blue-400'
                : 'hover:bg-gray-100 text-gray-600 hover:text-blue-600'
            }`}
          >
            {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
          <button className={`p-2 rounded-lg transition-all ${
            isDarkMode 
              ? 'hover:bg-gray-700 text-gray-400 hover:text-red-400'
              : 'hover:bg-gray-100 text-gray-600 hover:text-red-600'
          }`}>
            <Flag className="w-4 h-4" />
          </button>
          <button className={`p-2 rounded-lg transition-all ${
            isDarkMode 
              ? 'hover:bg-gray-700 text-gray-400 hover:text-blue-400'
              : 'hover:bg-gray-100 text-gray-600 hover:text-blue-600'
          }`}>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <p className={`leading-relaxed mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
        {displayText}
      </p>
      
      {shouldTruncate && (
        <button
          onClick={() => setExpanded(!expanded)}
          className={`text-sm font-medium flex items-center gap-1 ${
            isDarkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
          }`}
        >
          {expanded ? (
            <>Show less <ChevronUp className="w-4 h-4" /></>
          ) : (
            <>Show more <ChevronDown className="w-4 h-4" /></>
          )}
        </button>
      )}
      
      <div className={`mt-4 pt-4 border-t flex items-center justify-between ${
        isDarkMode ? 'border-red-800' : 'border-red-200'
      }`}>
        <div className={`flex items-center gap-2 text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          <AlertTriangle className="w-4 h-4 text-red-500" />
          <span>Flagged by ML Model</span>
        </div>
        {platform === 'twitter' && comment.metrics && (
          <div className={`flex gap-3 text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <span>❤️ {comment.metrics.like_count}</span>
            <span>🔄 {comment.metrics.retweet_count}</span>
          </div>
        )}
      </div>
    </div>
  );
};

function AppContent({
  url,
  setUrl,
  hashtag,
  setHashtag,
  results,
  setResults,
  isLoading,
  error,
  activeTab,
  setActiveTab,
  processingStep,
  handleYouTubeSubmit,
  handleTwitterSubmit,
  exportResults,
  currentPage,
  setCurrentPage,
  commentsPerPage,
}) {
  const { isDarkMode } = React.useContext(DarkModeContext);

  return (
    <div
      className={`min-h-screen w-full transition-all duration-700 ${
        isDarkMode
          ? 'bg-gradient-to-br from-slate-900 via-gray-900 to-indigo-950'
          : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
      }`}
    >
      
          <div className={`min-h-screen transition-all duration-700 ${
            isDarkMode 
              ? 'bg-gradient-to-br from-slate-900 via-gray-900 to-indigo-950' 
              : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
          }`}>
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
              <div className={`absolute w-96 h-96 rounded-full blur-3xl animate-pulse ${
                isDarkMode ? 'bg-blue-500/20' : 'bg-blue-300/40'
              } -top-20 -left-20`} />
              <div className={`absolute w-96 h-96 rounded-full blur-3xl animate-pulse ${
                isDarkMode ? 'bg-purple-500/20' : 'bg-purple-300/40'
              } top-1/2 -right-20 animation-delay-2000`} />
              <div className={`absolute w-96 h-96 rounded-full blur-3xl animate-pulse ${
                isDarkMode ? 'bg-green-500/20' : 'bg-green-300/40'
              } -bottom-20 left-1/3 animation-delay-4000`} />
            </div>

            <DarkModeToggle />
            
            <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">

              {/* Enhanced Header */}
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-br from-orange-500 via-white to-green-500 rounded-2xl flex items-center justify-center shadow-2xl ${
                    isDarkMode ? 'shadow-orange-500/30' : 'shadow-orange-400/50'
                  }`}>
                    <Shield className="w-8 h-8 text-gray-900" />
                  </div>
                  <div className="text-left">
                    <h1 className={`text-5xl font-bold bg-gradient-to-r from-orange-600 via-white to-green-600 bg-clip-text text-transparent ${
                      isDarkMode ? 'drop-shadow-lg' : ''
                    }`}>
                      Anti-India Sentinel
                    </h1>
                    <p className={`text-sm flex items-center gap-2 mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <Brain className="w-4 h-4" />
                      Powered by Advanced ML Detection • Real-time Analysis
                    </p>
                  </div>
                  <span className="text-4xl animate-bounce">🇮🇳</span>
                </div>
                <p className={`text-lg max-w-3xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Leveraging state-of-the-art Natural Language Processing to identify and flag harmful anti-India sentiment across social media platforms
                </p>
              </div>
              
              {/* Input Section */}
              <div className={`rounded-2xl shadow-2xl border mb-8 backdrop-blur-md ${
                isDarkMode 
                  ? 'bg-gray-800/70 border-gray-700' 
                  : 'bg-white/70 border-gray-200'
              }`}>
                <div className={`flex border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <button
                    onClick={() => {
                      setActiveTab('youtube');
                      setResults(null);
                      setError('');
                    }}
                    className={`flex-1 px-8 py-5 font-semibold transition-all ${
                      activeTab === 'youtube'
                        ? (isDarkMode 
                            ? 'text-red-400 border-b-4 border-red-500 bg-red-900/20'
                            : 'text-red-600 border-b-4 border-red-500 bg-red-50')
                        : (isDarkMode ? 'text-gray-400' : 'text-gray-500')
                    }`}
                  >
                    <div className="flex items-center justify-center gap-3">
                      <Youtube className="w-6 h-6" />
                      <span className="text-lg">YouTube Analysis</span>
                    </div>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('twitter');
                      setResults(null);
                      setError('');
                    }}
                    className={`flex-1 px-8 py-5 font-semibold transition-all ${
                      activeTab === 'twitter'
                        ? (isDarkMode 
                            ? 'text-blue-400 border-b-4 border-blue-500 bg-blue-900/20'
                            : 'text-blue-600 border-b-4 border-blue-500 bg-blue-50')
                        : (isDarkMode ? 'text-gray-400' : 'text-gray-500')
                    }`}
                  >
                    <div className="flex items-center justify-center gap-3">
                      <Hash className="w-6 h-6" />
                      <span className="text-lg">Twitter Analysis</span>
                    </div>
                  </button>
                </div>
                
                <div className="p-8">
                  {activeTab === 'youtube' ? (
                    <form onSubmit={handleYouTubeSubmit} className="space-y-6">
                      <div className="relative">
                        <Youtube className="absolute left-5 top-1/2 transform -translate-y-1/2 text-red-500 w-6 h-6" />
                        <input
                          type="text"
                          className={`w-full pl-16 pr-5 py-5 text-lg border-2 rounded-xl focus:ring-4 focus:ring-red-500/30 focus:border-red-500 transition-all ${
                            isDarkMode 
                              ? 'bg-gray-900/50 border-gray-700 text-gray-100 placeholder-gray-500'
                              : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
                          }`}
                          value={url}
                          onChange={(e) => setUrl(e.target.value)}
                          placeholder="https://www.youtube.com/watch?v=..."
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full px-8 py-5 bg-gradient-to-r from-red-600 to-red-700 text-white text-lg font-bold rounded-xl hover:from-red-700 hover:to-red-800 focus:ring-4 focus:ring-red-300 transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Zap className="w-6 h-6" />
                            Analyze YouTube Comments
                          </>
                        )}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleTwitterSubmit} className="space-y-6">
                      <div className="relative">
                        <Hash className="absolute left-5 top-1/2 transform -translate-y-1/2 text-blue-500 w-6 h-6" />
                        <input
                          type="text"
                          className={`w-full pl-16 pr-5 py-5 text-lg border-2 rounded-xl focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500 transition-all ${
                            isDarkMode 
                              ? 'bg-gray-900/50 border-gray-700 text-gray-100 placeholder-gray-500'
                              : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'
                          }`}
                          value={hashtag}
                          onChange={(e) => setHashtag(e.target.value)}
                          placeholder="#IndiaVsPakistan"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full px-8 py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-lg font-bold rounded-xl hover:from-blue-700 hover:to-blue-800 focus:ring-4 focus:ring-blue-300 transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Zap className="w-6 h-6" />
                            Analyze Twitter Hashtag
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
              
              {/* Processing Steps */}
              {isLoading && <ProcessingSteps currentStep={processingStep} isDarkMode={isDarkMode} />}
              
              {/* Error Message */}
              {error && (
                <div className={`rounded-xl border p-6 mb-8 ${
                  isDarkMode 
                    ? 'bg-red-900/20 border-red-700 text-red-300'
                    : 'bg-red-50 border-red-200 text-red-700'
                }`}>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6" />
                    <p className="font-medium text-lg">{error}</p>
                  </div>
                </div>
              )}
              
              {/* Results */}
              {results && (
                <div className="space-y-8 animate-fadeIn">
                  {/* Stats Dashboard */}
                  <StatsDashboard 
                    stats={{
                      total: results.counts.total,
                      safe: results.counts.non_anti_india,
                      flagged: results.counts.anti_india,
                      accuracy: 77
                    }}
                    isDarkMode={isDarkMode}
                  />
                  
                  {/* Charts Grid */}
                  <div className="grid grid-cols-2 gap-8">
                    {/* Pie Chart */}
                    <div className={`rounded-xl border p-6 backdrop-blur-sm ${
                      isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white/50 border-gray-200'
                    }`}>
                      <h3 className={`text-xl font-bold mb-6 flex items-center gap-2 ${
                        isDarkMode ? 'text-gray-100' : 'text-gray-900'
                      }`}>
                        <TrendingUp className="w-6 h-6 text-blue-500" />
                        Content Distribution
                      </h3>
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Safe', value: results.counts.non_anti_india, fill: '#10b981' },
                              { name: 'Flagged', value: results.counts.anti_india, fill: '#ef4444' }
                            ]}
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            label={(entry) => `${((entry.value / results.counts.total) * 100).toFixed(1)}%`}
                            stroke={isDarkMode ? '#374151' : '#fff'}
                            strokeWidth={3}
                          />
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: isDarkMode ? '#1f2937' : '#fff',
                              border: 'none',
                              borderRadius: '12px',
                              boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    
                    {/* Bar Chart */}
                    <div className={`rounded-xl border p-6 backdrop-blur-sm ${
                      isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white/50 border-gray-200'
                    }`}>
                      <h3 className={`text-xl font-bold mb-6 flex items-center gap-2 ${
                        isDarkMode ? 'text-gray-100' : 'text-gray-900'
                      }`}>
                        <Activity className="w-6 h-6 text-purple-500" />
                        Sentiment Analysis
                      </h3>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={[
                          { name: 'Safe Content', count: results.counts.non_anti_india, fill: '#10b981' },
                          { name: 'Flagged Content', count: results.counts.anti_india, fill: '#ef4444' }
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
                          <XAxis 
                            dataKey="name" 
                            tick={{ fill: isDarkMode ? '#9ca3af' : '#6b7280', fontSize: 12 }}
                          />
                          <YAxis 
                            tick={{ fill: isDarkMode ? '#9ca3af' : '#6b7280', fontSize: 12 }}
                          />
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: isDarkMode ? '#1f2937' : '#fff',
                              border: 'none',
                              borderRadius: '12px',
                              boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
                            }}
                          />
                          <Bar dataKey="count" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  
                  {/* Flagged Comments Section */}
                  <div className={`rounded-xl border backdrop-blur-sm ${
                    isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white/50 border-gray-200'
                  }`}>
                    <div className="p-6 border-b border-gray-700">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="w-7 h-7 text-red-500" />
                          <div>
                            <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                              Flagged Content
                            </h2>
                            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              {results.counts.anti_india} items detected by our ML model
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={exportResults}
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                            isDarkMode 
                              ? 'bg-blue-600 hover:bg-blue-700 text-white'
                              : 'bg-blue-500 hover:bg-blue-600 text-white'
                          }`}
                        >
                          <Download className="w-5 h-5" />
                          Export Results
                        </button>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      {results.anti_india_comments.length === 0 ? (
                        <div className="text-center py-16">
                          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
                          <p className={`text-2xl font-bold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                            No Harmful Content Detected!
                          </p>
                          <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            All analyzed content appears to be safe and positive.
                          </p>
                        </div>
                      ) : (
                       <div className="space-y-4">
  <div className="grid gap-4 max-h-[600px] overflow-y-auto pr-2">
    {results.anti_india_comments
      .slice((currentPage - 1) * commentsPerPage, currentPage * commentsPerPage)
      .map((comment, index) => (
        <CommentCard 
          key={index}
          comment={comment}
          index={(currentPage - 1) * commentsPerPage + index}
          platform={results.platform}
          source={results.source}
          isDarkMode={isDarkMode}
        />
      ))}
  </div>
  
  {results.anti_india_comments.length > commentsPerPage && (
    <div className="flex justify-center gap-2 mt-4">
      <button
        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
        disabled={currentPage === 1}
        className={`px-4 py-2 rounded-lg font-medium ${isDarkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-200 text-gray-800'} disabled:opacity-50`}
      >
        Previous
      </button>
      <span className={`px-4 py-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
        Page {currentPage} of {Math.ceil(results.anti_india_comments.length / commentsPerPage)}
      </span>
      <button
        onClick={() => setCurrentPage(p => Math.min(Math.ceil(results.anti_india_comments.length / commentsPerPage), p + 1))}
        disabled={currentPage === Math.ceil(results.anti_india_comments.length / commentsPerPage)}
        className={`px-4 py-2 rounded-lg font-medium ${isDarkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-200 text-gray-800'} disabled:opacity-50`}
      >
        Next
      </button>
    </div>
  )}
</div>
                      )}
                    </div>
                  </div>
                  
                  {/* ML Model Info Footer */}
                  <div className={`rounded-xl border p-6 backdrop-blur-sm ${
                    isDarkMode ? 'bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-700/50' : 'bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200'
                  }`}>
                    <div className="flex items-start gap-4">
                      <Brain className="w-12 h-12 text-purple-500 flex-shrink-0" />
                      <div>
                        <h3 className={`text-lg font-bold mb-2 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                          About Our ML Model
                        </h3>
                        <p className={`mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          This analysis is powered by a fine-tuned DistilBERT transformer model, trained on thousands of labeled examples to detect anti-India sentiment with 77% accuracy.
                        </p>
                        <div className="grid grid-cols-4 gap-4">
                          <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-800/50' : 'bg-white/70'}`}>
                            <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Model Type</p>
                            <p className={`text-sm font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>DistilBERT</p>
                          </div>
                          <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-800/50' : 'bg-white/70'}`}>
                            <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Accuracy</p>
                            <p className={`text-sm font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>77%</p>
                          </div>
                          <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-800/50' : 'bg-white/70'}`}>
                            <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Training Data</p>
                            <p className={`text-sm font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>10K+ samples</p>
                          </div>
                          <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-800/50' : 'bg-white/70'}`}>
                            <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Processing</p>
                            <p className={`text-sm font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>Real-time</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Footer */}
              <div className={`mt-12 text-center pb-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <p className="text-sm">
                  Built with ❤️ for India | Powered by Advanced ML & NLP Technologies
                </p>
              </div>
            </div>
          </div>
        
    </div>
  );
}

function App() {
  const [url, setUrl] = useState('');
  const [hashtag, setHashtag] = useState('');
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('youtube');
  const [processingStep, setProcessingStep] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const commentsPerPage = 50;

  const simulateProcessing = async (fetchFn) => {
    setProcessingStep(1);
    await new Promise(r => setTimeout(r, 800));
    
    const result = await fetchFn();
    
    setProcessingStep(2);
    await new Promise(r => setTimeout(r, 1000));
    
    setProcessingStep(3);
    await new Promise(r => setTimeout(r, 600));
    
    setProcessingStep(4);
    await new Promise(r => setTimeout(r, 400));
    
    return result;
  };

  const handleYouTubeSubmit = async (e) => {
    e.preventDefault();
    if (!url) {
      setError('Please enter a YouTube video URL.');
      return;
    }
    
    setIsLoading(true);
    setResults(null);
    setError('');
    setProcessingStep(0);
    
    try {
      const data = await simulateProcessing(async () => {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/analyze`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url }),
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
      });
      
      setResults(data);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
      setProcessingStep(0);
    }
  };
  
  const handleTwitterSubmit = async (e) => {
    e.preventDefault();
    if (!hashtag) {
      setError('Please enter a hashtag.');
      return;
    }
    
    setIsLoading(true);
    setResults(null);
    setError('');
    setProcessingStep(0);
    
    try {
      const data = await simulateProcessing(async () => {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/analyze-twitter`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ hashtag }),
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
      });
      
      setResults(data);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
      setProcessingStep(0);
    }
  };

  const exportResults = () => {
    if (!results) return;
    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `analysis-${Date.now()}.json`;
    link.click();
  };

  return (
     <DarkModeProvider>
      <AppContent
  url={url}
  setUrl={setUrl}
  hashtag={hashtag}
  setHashtag={setHashtag}
  results={results}
  setResults={setResults}
  isLoading={isLoading}
  error={error}
  activeTab={activeTab}
  setActiveTab={setActiveTab}
  processingStep={processingStep}
  handleYouTubeSubmit={handleYouTubeSubmit}
  handleTwitterSubmit={handleTwitterSubmit}
  exportResults={exportResults}
  currentPage={currentPage}
  setCurrentPage={setCurrentPage}
  commentsPerPage={commentsPerPage}
/>
    </DarkModeProvider>
  );
}

export default App;