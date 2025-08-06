import React, { useState } from 'react';
import { Check, Zap, Crown, Star, CreditCard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Subscription = () => {
  const { user, upgradeSubscription } = useAuth();
  const { createSession } = usePaymentContext();
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Get started with basic crypto intelligence',
      icon: <Zap className="h-6 w-6" />,
      features: [
        'Basic project analysis',
        '5 alerts per month',
        'Daily market sentiment',
        'Popular project tracking',
        'Community support'
      ],
      limitations: [
        'Limited historical data',
        'Basic sentiment analysis',
        'No real-time alerts'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$19.99',
      period: 'month',
      description: 'Advanced features for serious traders',
      icon: <Star className="h-6 w-6" />,
      featured: true,
      features: [
        'Advanced AI sentiment analysis',
        'Unlimited alerts',
        'Real-time notifications',
        'Historical trend analysis',
        '50+ tracked accounts',
        'Custom alert thresholds',
        'Priority support',
        'Export data (CSV/JSON)'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '$99.99',
      period: 'month',
      description: 'Complete solution for professional traders',
      icon: <Crown className="h-6 w-6" />,
      features: [
        'Everything in Pro',
        'API access',
        'Custom integrations',
        'White-label dashboard',
        '500+ tracked accounts',
        'Advanced analytics',
        'Dedicated account manager',
        'Custom alert logic',
        'Multi-user team access'
      ]
    }
  ];

  const handleSubscribe = async (plan) => {
    if (plan.id === 'free') {
      upgradeSubscription('free');
      return;
    }

    setIsProcessing(true);
    setSelectedPlan(plan.id);

    try {
      await createSession(plan.price);
      upgradeSubscription(plan.id);
      alert(`Successfully subscribed to ${plan.name} plan!`);
    } catch (error) {
      console.error('Payment error:', error);
      alert(`Payment failed: ${error.message}`);
    } finally {
      setIsProcessing(false);
      setSelectedPlan(null);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            Choose Your <span className="gradient-text">Intelligence Level</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Unlock the full potential of crypto market intelligence with our flexible pricing plans
          </p>
        </div>

        {user && (
          <div className="card mb-8 bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-blue-500/30">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-1">Current Plan</h3>
                <p className="text-slate-400 capitalize">{user.subscription_plan} subscription</p>
              </div>
              <div className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5 text-blue-500" />
                <span className="text-blue-500 font-medium">Active</span>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`subscription-tier ${plan.featured ? 'featured' : ''}`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="flex items-center justify-center mb-4">
                <div className={`p-3 rounded-full ${
                  plan.featured 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500' 
                    : 'bg-slate-700'
                }`}>
                  {plan.icon}
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="text-3xl font-bold mb-2">
                {plan.price}
                {plan.period !== 'forever' && (
                  <span className="text-lg font-normal text-slate-400">/{plan.period}</span>
                )}
              </div>
              <p className="text-slate-400 mb-6">{plan.description}</p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
                {plan.limitations && plan.limitations.map((limitation, index) => (
                  <li key={`limit-${index}`} className="flex items-center text-slate-500">
                    <div className="h-5 w-5 mr-3 flex-shrink-0 flex items-center justify-center">
                      <div className="h-1 w-3 bg-slate-500 rounded"></div>
                    </div>
                    <span className="text-sm">{limitation}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(plan)}
                disabled={
                  isProcessing && selectedPlan === plan.id || 
                  (user && user.subscription_plan === plan.id)
                }
                className={`w-full btn ${
                  plan.featured ? 'btn-primary' : 'btn-secondary'
                } ${(user && user.subscription_plan === plan.id) ? 'opacity-50' : ''}`}
              >
                {isProcessing && selectedPlan === plan.id ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Processing...
                  </div>
                ) : user && user.subscription_plan === plan.id ? (
                  'Current Plan'
                ) : plan.id === 'free' ? (
                  'Get Started'
                ) : (
                  'Subscribe Now'
                )}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-6 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">How does the sentiment analysis work?</h3>
              <p className="text-slate-400">
                Our AI analyzes millions of social media posts, news articles, and forum discussions 
                to gauge market sentiment around specific crypto projects using advanced natural language processing.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Can I change my plan anytime?</h3>
              <p className="text-slate-400">
                Yes, you can upgrade or downgrade your subscription at any time. Changes take effect immediately 
                and billing is prorated accordingly.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">What payment methods do you accept?</h3>
              <p className="text-slate-400">
                We accept all major cryptocurrencies through our integrated wallet payment system. 
                Payments are secure and processed instantly.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Is there a free trial?</h3>
              <p className="text-slate-400">
                Our Free plan gives you access to basic features without any time limit. 
                You can upgrade to unlock advanced features whenever you're ready.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;