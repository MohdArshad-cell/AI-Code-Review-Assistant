import React, { useState } from 'react';

// Define the structure of our AI feedback
export interface AIFeedback {
  readability: string;
  optimization: string;
  security: string;
  suggested_code: string;
  qualityScore: number;
}

interface ReviewTabsProps {
  feedback: AIFeedback;
}

type TabName = 'readability' | 'optimization' | 'security' | 'score';

const ReviewTabs: React.FC<ReviewTabsProps> = ({ feedback }) => {
  const [activeTab, setActiveTab] = useState<TabName>('readability');

  const tabs: { id: TabName; label: string }[] = [
    { id: 'readability', label: 'Readability' },
    { id: 'optimization', label: 'Optimization' },
    { id: 'security', label: 'Security' },
    { id: 'score', label: 'Score' },
  ];

  const getTabContent = () => {
    switch (activeTab) {
      case 'readability':
        return feedback.readability;
      case 'optimization':
        return feedback.optimization;
      case 'security':
        return feedback.security;
      case 'score':
        return `Overall Quality Score: ${feedback.qualityScore} / 10`;
      default:
        return '';
    }
  };

  const getTabColor = (tabId: TabName) => {
    if (tabId === 'security' && feedback.security.includes('Critical')) {
      return 'border-red-500 text-red-400';
    }
    if (tabId === 'score') {
      return feedback.qualityScore < 7 ? 'border-yellow-500 text-yellow-400' : 'border-green-500 text-green-400';
    }
    return 'border-gray-700 text-gray-400';
  };

  return (
    <div className="w-full">
      {/* Tab Headers */}
      <div className="flex border-b border-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 font-medium -mb-[1px] ${
              activeTab === tab.id
                ? `border-b-2 border-indigo-500 text-white`
                : getTabColor(tab.id)
            } hover:text-white`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-4 bg-gray-800 rounded-b-lg">
        <p className="whitespace-pre-wrap">{getTabContent()}</p>
      </div>
    </div>
  );
};

export default ReviewTabs;