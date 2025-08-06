import React, { useState } from 'react';
import { Search, TrendingUp, TrendingDown, BarChart3, MessageCircle, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import SentimentAnalysis from '../components/SentimentAnalysis';

const ProjectAnalysis = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [analysisData, setAnalysisData] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const popularProjects = [
    { name: 'Bitcoin', ticker: 'BTC', mentions: 1247, sentiment: 0.78 },
    { name: 'Ethereum', ticker: 'ETH', mentions: 986, sentiment: 0.65 },
    { name: 'Solana', ticker: 'SOL', mentions: 654, sentiment: 0.82 },
    { name: 'Cardano', ticker: 'ADA', mentions: 432, sentiment: 0.45 },
    { name: 'Polygon', ticker: 'MATIC', mentions: 287, sentiment: 0.71 }
  ];

  const handleProjectSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsAnalyzing(true);
    setSelectedProject(searchQuery);
    
    // Simulate API call delay
    setTimeout(() => {
      setAnalysisData({
        project: searchQuery,
        totalMentions: Math.floor(Math.random() * 1000) + 100,
        sentiment: Math.random(),
        mentionTrend: Math.random() > 0.5 ? 'up' : 'down',
        trendPercentage: Math.floor(Math.random() * 50) + 5,
        timeframe: '24h',
        keyTopics: [
          'Price prediction',
          'Technical analysis',
          'Partnership news',
          'Development updates'
        ],
        sentimentBreakdown: {
          positive: Math.floor(Math.random() * 40) + 30,
          neutral: Math.floor(Math.random() * 30) + 20,
          negative: Math.floor(Math.random() * 30) + 10
        }
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  const getSentimentColor = (sentiment) => {
    if (sentiment > 0.6) return 'sentiment-positive';
    if (sentiment < 0.4) return 'sentiment-negative';
    return 'sentiment-neutral';
  };

  const getSentimentLabel = (sentiment) => {
    if (sentiment > 0.6) return 'Bullish';
    if (sentiment < 0.4) return 'Bearish';
    return 'Neutral';
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please sign in to access project analysis</h2>
          <p className="text-slate-400">You need to be authenticated to view this content.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Project Analysis</h1>
          <p className="text-slate-400">Analyze sentiment and discussions around crypto projects</p>
        </div>

        {/* Search Section */}
        <div className="card mb-8">
          <h2 className="text-xl font-semibold mb-4">Search Project</h2>
          <div className="flex gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter project name or ticker (e.g., Bitcoin, BTC)"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none"
                onKeyPress={(e) => e.key === 'Enter' && handleProjectSearch()}
              />
            </div>
            <button
              onClick={handleProjectSearch}
              disabled={!searchQuery.trim() || isAnalyzing}
              className="btn btn-primary"
            >
              <Search className="h-4 w-4 mr-2" />
              {isAnalyzing ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
        </div>

        {/* Popular Projects */}
        <div className="card mb-8">
          <h2 className="text-xl font-semibold mb-4">Popular Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularProjects.map((project, index) => (
              <div
                key={index}
                className="p-4 bg-slate-800/50 rounded-lg cursor-pointer hover:bg-slate-800/70 transition-colors"
                onClick={() => {
                  setSearchQuery(project.name);
                  setSelectedProject(project.name);
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="font-semibold">{project.name}</div>
                    <div className="text-sm text-slate-400">{project.ticker}</div>
                  </div>
                  <div className={`text-sm font-medium ${getSentimentColor(project.sentiment)}`}>
                    {getSentimentLabel(project.sentiment)}
                  </div>
                </div>
                <div className="text-sm text-slate-400">{project.mentions} mentions today</div>
              </div>
            ))}
          </div>
        </div>

        {/* Analysis Results */}
        {isAnalyzing && (
          <div className="card mb-8">
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <p className="text-slate-400">Analyzing sentiment for {selectedProject}...</p>
            </div>
          </div>
        )}

        {analysisData && !isAnalyzing && (
          <div className="space-y-8">
            {/* Analysis Overview */}
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Analysis Results for {analysisData.project}</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="metric-card">
                  <div className="flex items-center justify-between mb-2">
                    <MessageCircle className="h-6 w-6 text-blue-500" />
                    <span className="text-sm text-slate-400">{analysisData.timeframe}</span>
                  </div>
                  <div className="text-2xl font-bold">{analysisData.totalMentions}</div>
                  <div className="text-sm text-slate-400">Total Mentions</div>
                </div>

                <div className="metric-card">
                  <div className="flex items-center justify-between mb-2">
                    <BarChart3 className="h-6 w-6 text-purple-500" />
                    <span className="text-sm text-slate-400">Overall</span>
                  </div>
                  <div className={`text-2xl font-bold ${getSentimentColor(analysisData.sentiment)}`}>
                    {getSentimentLabel(analysisData.sentiment)}
                  </div>
                  <div className="text-sm text-slate-400">Sentiment</div>
                </div>

                <div className="metric-card">
                  <div className="flex items-center justify-between mb-2">
                    {analysisData.mentionTrend === 'up' ? (
                      <TrendingUp className="h-6 w-6 text-green-500" />
                    ) : (
                      <TrendingDown className="h-6 w-6 text-red-500" />
                    )}
                    <span className="text-sm text-slate-400">Trend</span>
                  </div>
                  <div className={`text-2xl font-bold ${
                    analysisData.mentionTrend === 'up' ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {analysisData.mentionTrend === 'up' ? '+' : '-'}{analysisData.trendPercentage}%
                  </div>
                  <div className="text-sm text-slate-400">Mention Change</div>
                </div>
              </div>
            </div>

            {/* Sentiment Analysis Component */}
            <SentimentAnalysis 
              project={analysisData.project}
              sentimentData={analysisData.sentimentBreakdown}
            />

            {/* Key Topics */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Key Discussion Topics</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {analysisData.keyTopics.map((topic, index) => (
                  <div key={index} className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="font-medium">{topic}</div>
                    <div className="text-sm text-slate-400 mt-1">
                      {Math.floor(Math.random() * 100) + 20} mentions
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Subscription Upgrade */}
        {user.subscription_plan === 'free' && (
          <div className="card bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-blue-500/30">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Unlock Advanced Analysis</h3>
              <p className="text-slate-400 mb-4">
                Get detailed sentiment breakdowns, historical data, and AI-powered insights
              </p>
              <a href="/subscription" className="btn btn-primary">
                Upgrade to Pro
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectAnalysis;