import { useState } from 'react';
import Navbar from './components/Navbar';
import CodeEditor from './components/CodeEditor';
import ReviewTabs, { type AIFeedback } from './components/ReviewTabs'; // Import the type
import CodeDiffViewer from './components/CodeDiffViewer'; // Import the new component

function App() {
  const [code, setCode] = useState<string>('function proc(data) {\n  var sql = "SELECT * FROM users WHERE id = " + data.id;\n  // ...\n}');
  const [language, setLanguage] = useState<string>('javascript');
  
  // State to hold the AI feedback
  const [feedback, setFeedback] = useState<AIFeedback | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Function to fetch the mock review
  const handleReview = async () => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Fetch from the public folder
    const response = await fetch('/mockFeedback.json'); 
    const data: AIFeedback = await response.json();
    
    setFeedback(data);
    setIsLoading(false);
  };

  return (
    <div className="flex h-screen w-full flex-col bg-gray-900 text-gray-200">
      <Navbar />

      <main className="flex flex-1 overflow-auto p-4">
        {/* Main 2-column layout */}
        <div className="grid flex-1 grid-cols-1 gap-8 lg:grid-cols-2">
          
          {/* Left Column: Code Editor */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold">
                Paste your code
              </h2>
              {/* This is where we'll use setLanguage later */}
            </div>
            <div className="flex-1 min-h-[300px] lg:min-h-0">
              <CodeEditor
                language={language}
                value={code}
                onChange={(newCode) => setCode(newCode || '')}
              />
            </div>
            <button
              onClick={handleReview}
              disabled={isLoading}
              className={`mt-4 rounded-md px-6 py-2 font-medium text-white ${
                isLoading ? 'bg-gray-600' : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {isLoading ? 'Reviewing...' : 'Review Code'}
            </button>
          </div>

          {/* Right Column: AI Feedback */}
          <div className="flex flex-col">
            <h2 className="text-lg font-semibold mb-2">AI Review</h2>
            
            {isLoading && (
              <div className="flex-1 flex items-center justify-center">
                <p>Analyzing your code...</p>
              </div>
            )}

            {!isLoading && !feedback && (
              <div className="flex-1 flex items-center justify-center rounded-lg bg-gray-800">
                <p>Click "Review Code" to see the AI feedback.</p>
              </div>
            )}
            
            {feedback && (
              <div className="flex flex-1 flex-col gap-6 overflow-auto">
                {/* 1. Review Tabs */}
                <ReviewTabs feedback={feedback} />
                
                {/* 2. Diff Viewer */}
                <div>
                  <h3 className="mb-2 text-md font-semibold">Suggested Fixes</h3>
                  <CodeDiffViewer 
                    oldCode={code} 
                    newCode={feedback.suggested_code} 
                  />
                </div>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;