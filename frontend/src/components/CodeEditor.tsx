import React from 'react';
import { Editor } from '@monaco-editor/react';

// Define the component's props
interface CodeEditorProps {
  language: string;
  value: string;
  onChange: (value: string | undefined) => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ language, value, onChange }) => {
  return (
    <div className="h-full w-full overflow-hidden rounded-lg border border-gray-700">
      <Editor
        height="100%"
        width="100%"
        language={language}
        theme="vs-dark" // Use the built-in dark theme
        value={value}
        onChange={onChange}
        options={{
          minimap: { enabled: false }, // Disable the minimap
          fontSize: 14,
          scrollBeyondLastLine: false,
          automaticLayout: true, // Ensure editor resizes
        }}
      />
    </div>
  );
};

export default CodeEditor;