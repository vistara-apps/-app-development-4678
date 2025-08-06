import React, { useState } from 'react';
import { Bell, Plus, Trash2, Settings, TrendingUp, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { format } from 'date-fns';

const Alerts = () => {
  const { user } = useAuth();
  const [activeAlerts, setActiveAlerts] = useState([
    {
      id: 1,
      project: 'Bitcoin',
      ticker: 'BTC',
      type: 'mention_spike',
      threshold: 50,
      isActive: true,
      createdAt: new Date(Date.now() - 86400000)
    },
    {
      id: 2,
      project: 'Ethereum',
      ticker: 'ETH',
      type: 'sentiment_change',
      threshold: 20,
      isActive: true,
      createdAt: new Date(Date.now() - 172800000)
    },
    {
      id: 3,
      project: 'Solana',
      ticker: 'SOL',
      type: 'new_mention',
      threshold: 10,
      isActive: false,
      createdAt: new Date(Date.now() - 259200000)
    }
  ]);

  const [alertHistory, setAlertHistory] = useState([
    {
      id: 1,
      message: 'High activity detected for $PEPE - 300% increase in mentions',
      timestamp: new Date(),
      type: 'mention_spike',
      project: 'PEPE'
    },
    {
      id: 2,
      message: 'Sentiment shift for $ADA - Negative sentiment rising',
      timestamp: new Date(Date.now() - 300000),
      type: 'sentiment_change',
      project: 'ADA'
    },
    {
      id: 3,
      message: 'New project mention: $BONK gaining traction',
      timestamp: new Date(Date.now() - 600000),
      type: 'new_mention',
      project: 'BONK'
    }
  ]);

  const [showCreateAlert, setShowCreateAlert] = useState(false);
  const [newAlert, setNewAlert] = useState({
    project: '',
    ticker: '',
    type: 'mention_spike',
    threshold: 50
  });

  const alertTypes = [
    { value: 'mention_spike', label: 'Mention Spike', icon: <TrendingUp className="h-4 w-4" /> },
    { value: 'sentiment_change', label: 'Sentiment Change', icon: <MessageCircle className="h-4 w-4" /> },
    { value: 'new_mention', label: 'New Mention', icon: <Bell className="h-4 w-4" /> }
  ];

  const handleCreateAlert = () => {
    if (!newAlert.project.trim()) return;

    const alert = {
      id: Date.now(),
      ...newAlert,
      isActive: true,
      createdAt: new Date()
    };

    setActiveAlerts([...activeAlerts, alert]);
    setNewAlert({ project: '', ticker: '', type: 'mention_spike', threshold: 50 });
    setShowCreateAlert(false);
  };

  const toggleAlert = (id) => {
    setActiveAlerts(alerts =>
      alerts.map(alert =>
        alert.id === id ? { ...alert, isActive: !alert.isActive } : alert
      )
    );
  };

  const deleteAlert = (id) => {
    setActiveAlerts(alerts => alerts.filter(alert => alert.id !== id));
  };

  const getAlertTypeInfo = (type) => {
    return alertTypes.find(t => t.value === type) || alertTypes[0];
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please sign in to manage alerts</h2>
          <p className="text-slate-400">You need to be authenticated to view this content.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold mb-2">Alert Management</h1>
              <p className="text-slate-400">Set up and manage your crypto project alerts</p>
            </div>
            <button
              onClick={() => setShowCreateAlert(true)}
              className="btn btn-primary"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Alert
            </button>
          </div>
        </div>

        {/* Create Alert Modal */}
        {showCreateAlert && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="card max-w-md w-full">
              <h2 className="text-xl font-semibold mb-4">Create New Alert</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Project Name</label>
                  <input
                    type="text"
                    value={newAlert.project}
                    onChange={(e) => setNewAlert({ ...newAlert, project: e.target.value })}
                    placeholder="e.g., Bitcoin"
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Ticker (Optional)</label>
                  <input
                    type="text"
                    value={newAlert.ticker}
                    onChange={(e) => setNewAlert({ ...newAlert, ticker: e.target.value })}
                    placeholder="e.g., BTC"
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Alert Type</label>
                  <select
                    value={newAlert.type}
                    onChange={(e) => setNewAlert({ ...newAlert, type: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none"
                  >
                    {alertTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Threshold (%)</label>
                  <input
                    type="number"
                    value={newAlert.threshold}
                    onChange={(e) => setNewAlert({ ...newAlert, threshold: parseInt(e.target.value) })}
                    min="1"
                    max="1000"
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={handleCreateAlert} className="btn btn-primary flex-1">
                  Create Alert
                </button>
                <button
                  onClick={() => setShowCreateAlert(false)}
                  className="btn btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Active Alerts */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Settings className="h-5 w-5 mr-2 text-blue-500" />
              Active Alerts ({activeAlerts.filter(a => a.isActive).length})
            </h2>
            <div className="space-y-3">
              {activeAlerts.map((alert) => {
                const typeInfo = getAlertTypeInfo(alert.type);
                return (
                  <div key={alert.id} className="p-4 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          {typeInfo.icon}
                          <span className="font-medium">{alert.project}</span>
                          {alert.ticker && (
                            <span className="text-slate-400">({alert.ticker})</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => toggleAlert(alert.id)}
                          className={`w-10 h-6 rounded-full transition-colors ${
                            alert.isActive ? 'bg-green-500' : 'bg-slate-600'
                          }`}
                        >
                          <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                            alert.isActive ? 'translate-x-5' : 'translate-x-1'
                          }`}></div>
                        </button>
                        <button
                          onClick={() => deleteAlert(alert.id)}
                          className="p-1 text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="text-sm text-slate-400">
                      {typeInfo.label} • {alert.threshold}% threshold
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      Created {format(alert.createdAt, 'MMM dd, yyyy')}
                    </div>
                  </div>
                );
              })}
              {activeAlerts.length === 0 && (
                <div className="text-center py-8 text-slate-400">
                  No alerts configured yet. Create your first alert to get started.
                </div>
              )}
            </div>
          </div>

          {/* Alert History */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Bell className="h-5 w-5 mr-2 text-orange-500" />
              Recent Alerts
            </h2>
            <div className="space-y-3">
              {alertHistory.map((alert) => (
                <div key={alert.id} className="alert-item">
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-sm font-medium">{alert.message}</div>
                    <span className="text-xs text-slate-500">{alert.project}</span>
                  </div>
                  <div className="text-xs text-slate-400">
                    {format(alert.timestamp, 'MMM dd, HH:mm')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subscription Upgrade */}
        {user.subscription_plan === 'free' && (
          <div className="mt-8 card bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-blue-500/30">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Unlock Advanced Alerts</h3>
              <p className="text-slate-400 mb-4">
                Get unlimited alerts, custom thresholds, and instant notifications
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

export default Alerts;