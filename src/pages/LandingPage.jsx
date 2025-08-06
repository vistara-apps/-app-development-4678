import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TrendingUp, Bell, BarChart3, Users, ArrowRight, Shield, Zap, Target } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const { login, signup, user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signup(email, password);
      }
      navigate('/dashboard');
    } catch (error) {
      console.error('Auth error:', error);
    }
  };

  if (user) {
    navigate('/dashboard');
    return null;
  }

  const features = [
    {
      icon: <Users className="h-8 w-8 text-blue-500" />,
      title: "High-Signal Account Monitoring",
      description: "Track influential crypto accounts and analysts to surface important updates and insights."
    },
    {
      icon: <Bell className="h-8 w-8 text-purple-500" />,
      title: "Crypto Project Mention Alerts",
      description: "Get real-time alerts on new crypto project mentions across social platforms."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-pink-500" />,
      title: "Project-Specific Sentiment Analysis",
      description: "Analyze discussions around crypto projects to gauge sentiment and identify trends."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-500" />,
      title: "Market Sentiment Tracking",
      description: "Monitor overall sentiment and trends across the broader crypto market."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">CryptoSentinel</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto">
            Harness the power of crypto market intelligence for informed trading and investing
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <div className="flex items-center text-slate-300">
              <Shield className="h-5 w-5 mr-2 text-blue-500" />
              AI-Powered Intelligence
            </div>
            <div className="flex items-center text-slate-300">
              <Zap className="h-5 w-5 mr-2 text-purple-500" />
              Real-Time Alerts
            </div>
            <div className="flex items-center text-slate-300">
              <Target className="h-5 w-5 mr-2 text-pink-500" />
              Market Sentiment
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-slate-800/50">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Powerful Features for <span className="gradient-text">Crypto Intelligence</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-slate-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Auth Section */}
      <section className="py-20 px-4">
        <div className="container max-w-md mx-auto">
          <div className="card">
            <h2 className="text-2xl font-bold text-center mb-6">
              {isLogin ? 'Sign In' : 'Create Account'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none"
                  placeholder="Enter your password"
                  required
                />
              </div>
              <button type="submit" className="w-full btn btn-primary">
                {isLogin ? 'Sign In' : 'Create Account'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <div className="text-center mt-4">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-blue-400 hover:text-blue-300"
              >
                {isLogin ? 'Need an account? Sign up' : 'Already have an account? Sign in'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your <span className="gradient-text">Crypto Trading</span>?
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Join thousands of traders who are already using CryptoSentinel to stay ahead of the market.
          </p>
          <Link to="/subscription" className="btn btn-primary text-lg">
            Start Your Journey
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;