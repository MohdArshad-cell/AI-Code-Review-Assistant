import Navbar from './components/Navbar';
// We no longer need App.css
// import './App.css';

function App() {
  return (
    <div className="flex h-screen w-full flex-col bg-gray-900 text-gray-200">
      {/* Add the Navbar */}
      <Navbar />

      {/* Main content area will go here */}
      <main className="flex-1 overflow-auto p-4">
        <h2>Welcome to the Review Tool</h2>
      </main>
    </div>
  );
}

export default App;