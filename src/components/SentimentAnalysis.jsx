import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, MessageCircle } from 'lucide-react';
import OpenAI from 'openai';

const SentimentAnalysis = ({ project, sentimentData }) => {
  const [aiInsights, setAiInsights] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const openai = new OpenAI({
    apiKey: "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",
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });

  useEffect(() => {
    generateAIInsights();
  }, [project, sentimentData]);

  const generateAIInsights = async () => {
    setIsGenerating(true);
    try {
      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "user",
            content: `Analyze the sentiment data for ${project}. The sentiment breakdown is: ${sentimentData.positive}% positive, ${sentimentData.neutral}% neutral, ${sentimentData.negative}% negative. Provide a brief analysis of what this means for investors and traders. Keep it under 150 words and focus on actionable insights.`
          }
        ],
        max_tokens: 200,
        temperature: 0.7,
      });

      setAiInsights(completion.choices[0].message.content);
    } catch (error) {
      console.error('Error generating AI insights:', error);
      setAiInsights('Unable to generate AI insights at this time. Please try again later.');
    } finally {
      setIsGenerating(false);
    }
  };

  const maxValue = Math.max(sentimentData.positive, sentimentData.neutral, sentimentData.negative);

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <BarChart3 className="h-5 w-5 mr-2 text-blue-500" />
        Sentiment Breakdown
      </h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        {/* Sentiment Chart */}
        <div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-green-500 font-medium">Positive</span>
                <span className="text-green-500">{sentimentData.positive}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-green-500 to-green-400 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(sentimentData.positive / maxValue) * 100}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-yellow-500 font-medium">Neutral</span>
                <span className="text-yellow-500">{sentimentData.neutral}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-yellow-500 to-yellow-400 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(sentimentData.neutral / maxValue) * 100}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-red-500 font-medium">Negative</span>
                <span className="text-red-500">{sentimentData.negative}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-red-500 to-red-400 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(sentimentData.negative / maxValue) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div>
          <h4 className="font-medium mb-3 flex items-center">
            <TrendingUp className="h-4 w-4 mr-2 text-purple-500" />
            AI Analysis
          </h4>
          {isGenerating ? (
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-500"></div>
              <span className="text-slate-400 text-sm">Generating insights...</span>
            </div>
          ) : (
            <p className="text-slate-300 text-sm leading-relaxed">{aiInsights}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SentimentAnalysis;