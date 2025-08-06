import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Bell, BarChart3, Users, Activity, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { format } from 'date-fns';
import LoadingSpinner from '../components/LoadingSpinner';
import SkeletonCard from '../components/SkeletonCard';
import ProgressBar from '../components/ProgressBar';
import MetricChart from '../components/MetricChart';
import EmptyState from '../components/EmptyState';

const Dashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [marketData, setMarketData] = useState({
    totalMentions: 12487,
    sentimentScore: 0.72,
    activeAlerts: 8,
    trackedAccounts: 245
  });

  const [recentMentions, setRecentMentions] = useState([
    {
      id: 1,
      project: 'Bitcoin',
      ticker: 'BTC',
      mentions: 1247,
      sentiment: 0.78,
      change: 12.5,
      timestamp: new Date()
    },
    {
      id: 2,
      project: 'Ethereum',
      ticker: 'ETH',
      mentions: 986,
      sentiment: 0.65,
      change: -5.2,
      timestamp: new Date()
    },
    {
      id: 3,
      project: 'Solana',
      ticker: 'SOL',
      mentions: 654,
      sentiment: 0.82,
      change: 18.7,
      timestamp: new Date()
    }
  ]);

  const [recentAlerts, setRecentAlerts] = useState([
    {
      id: 1,
      message: 'High activity detected for $PEPE - 300% increase in mentions',
      timestamp: new Date(),
      type: 'mention_spike'
    },
    {
      id: 2,
      message: 'Sentiment shift for $ADA - Negative sentiment rising',
      timestamp: new Date(Date.now() - 300000),
      type: 'sentiment_change'
    },
    {
      id: 3,
      message: 'New project mention: $BONK gaining traction',
      timestamp: new Date(Date.now() - 600000),
      type: 'new_mention'
    }
  ]);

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

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  // Sample chart data
  const mentionTrendData = [
    { label: 'Mon', value: 1200 },
    { label: 'Tue', value: 1450 },
    { label: 'Wed', value: 1100 },
    { label: 'Thu', value: 1650 },
    { label: 'Fri', value: 1247 },
  ];

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please sign in to access the dashboard</h2>
          <p className="text-slate-400">You need to be authenticated to view this content.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        <div className="mb-8 fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 gradient-text">Welcome back, {user.email}</h1>
              <p className="text-slate-400 text-lg">Here's what's happening in the crypto market today</p>
            </div>
            <button 
              onClick={handleRefresh}
              disabled={refreshing}
              className="btn btn-secondary"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>

        {/* Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {loading ? (
            <>
              <SkeletonCard variant="metric" />
              <SkeletonCard variant="metric" />
              <SkeletonCard variant="metric" />
              <SkeletonCard variant="metric" />
            </>
          ) : (
            <>
              <div className="metric-card slide-in">
                <div className="flex items-center justify-between mb-2">
                  <BarChart3 className="h-6 w-6 text-blue-500" />
                  <span className="text-sm text-slate-400">24h</span>
                </div>
                <div className="text-2xl font-bold">{marketData.totalMentions.toLocaleString()}</div>
                <div className="text-sm text-slate-400">Total Mentions</div>
                <div className="mt-3">
                  <ProgressBar 
                    value={marketData.totalMentions} 
                    max={15000} 
                    size="sm" 
                    showLabel={false}
                    animated={true}
                  />
                </div>
              </div>

              <div className="metric-card slide-in" style={{ animationDelay: '0.1s' }}>
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="h-6 w-6 text-green-500" />
                  <span className="text-sm text-slate-400">Overall</span>
                </div>
                <div className="text-2xl font-bold sentiment-positive">
                  {(marketData.sentimentScore * 100).toFixed(0)}%
                </div>
                <div className="text-sm text-slate-400">Market Sentiment</div>
                <div className="mt-3">
                  <ProgressBar 
                    value={marketData.sentimentScore * 100} 
                    max={100} 
                    size="sm" 
                    variant="sentiment"
                    showLabel={false}
                    animated={true}
                  />
                </div>
              </div>

              <div className="metric-card slide-in" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center justify-between mb-2">
                  <Bell className="h-6 w-6 text-orange-500" />
                  <span className="text-sm text-slate-400">Active</span>
                </div>
                <div className="text-2xl font-bold">{marketData.activeAlerts}</div>
                <div className="text-sm text-slate-400">Alerts</div>
                <div className="mt-3">
                  <ProgressBar 
                    value={marketData.activeAlerts} 
                    max={20} 
                    size="sm" 
                    variant="warning"
                    showLabel={false}
                    animated={true}
                  />
                </div>
              </div>

              <div className="metric-card slide-in" style={{ animationDelay: '0.3s' }}>
                <div className="flex items-center justify-between mb-2">
                  <Users className="h-6 w-6 text-purple-500" />
                  <span className="text-sm text-slate-400">Tracked</span>
                </div>
                <div className="text-2xl font-bold">{marketData.trackedAccounts}</div>
                <div className="text-sm text-slate-400">Accounts</div>
                <div className="mt-3">
                  <ProgressBar 
                    value={marketData.trackedAccounts} 
                    max={500} 
                    size="sm" 
                    variant="primary"
                    showLabel={false}
                    animated={true}
                  />
                </div>
              </div>
            </>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Top Mentions */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Activity className="h-5 w-5 mr-2 text-blue-500" />
              Top Project Mentions
            </h2>
            <div className="space-y-4">
              {recentMentions.map((mention) => (
                <div key={mention.id} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div>
                      <div className="font-semibold">{mention.project} ({mention.ticker})</div>
                      <div className="text-sm text-slate-400">{mention.mentions} mentions</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-semibold ${getSentimentColor(mention.sentiment)}`}>
                      {getSentimentLabel(mention.sentiment)}
                    </div>
                    <div className={`text-sm flex items-center ${
                      mention.change > 0 ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {mention.change > 0 ? (
                        <TrendingUp className="h-4 w-4 mr-1" />
                      ) : (
                        <TrendingDown className="h-4 w-4 mr-1" />
                      )}
                      {Math.abs(mention.change)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Alerts */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Bell className="h-5 w-5 mr-2 text-orange-500" />
              Recent Alerts
            </h2>
            <div className="space-y-3">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="alert-item">
                  <div className="text-sm font-medium mb-1">{alert.message}</div>
                  <div className="text-xs text-slate-400">
                    {format(alert.timestamp, 'MMM dd, HH:mm')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subscription Status */}
        {user.subscription_plan === 'free' && (
          <div className="mt-8 card bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-blue-500/30">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-1">Upgrade Your Plan</h3>
                <p className="text-slate-400">Get access to advanced features and real-time analytics</p>
              </div>
              <a href="/subscription" className="btn btn-primary">
                Upgrade Now
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
