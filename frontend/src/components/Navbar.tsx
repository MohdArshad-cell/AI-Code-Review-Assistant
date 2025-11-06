import React from 'react';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-gray-700 bg-gray-950 p-4">
      <div className="text-xl font-bold">
        <span>🤖</span> AI Code Review Assistant
      </div>
      
      {/* We'll add user auth links (Login/Signup) here later in Phase 3 */}
      <div>
        <button className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
          Login
        </button>
      </div>
    </nav>
  );
}