import React from 'react';
// Import 'DiffMethod' along with the default export
import ReactDiffViewer, { DiffMethod } from 'react-diff-viewer-continued'; 

// Define the component's props
interface CodeDiffViewerProps {
  oldCode: string;
  newCode: string;
}

const CodeDiffViewer: React.FC<CodeDiffViewerProps> = ({ oldCode, newCode }) => {
  return (
    <div className="w-full rounded-lg border border-gray-700">
      <ReactDiffViewer
        oldValue={oldCode}
        newValue={newCode}
        splitView={true} // Show side-by-side comparison
        useDarkTheme={true} // Use the built-in dark theme
        
        // --- THIS IS THE FIX ---
        // Change the string to the enum value
        compareMethod={DiffMethod.CHARS} 
      />
    </div>
  );
};

export default CodeDiffViewer;