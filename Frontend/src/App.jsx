// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
import React from 'react';
import TrendDiscovery from './components/TrendDiscovery';
import ContentAnalyzer from './components/ContentAnalyzer';
import StrategyGenerator from './components/StrategyGenerator';
import CompetitorTracker from './components/CompetitorTracker';

function App() {
  // A simple card component for consistent styling
  const Card = ({ title, children }) => (
    <div className="p-6 bg-white border rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      {children}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight">AI Content Strategy Engine</h1>
          <p className="text-gray-600 mt-2">Your unified dashboard for data-driven content creation.</p>
        </header>
        
        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card title="Trend Discovery">
            <TrendDiscovery />
          </Card>
          <Card title="Content Analyzer">
            <ContentAnalyzer />
          </Card>
          <Card title="Strategy Generator">
            <StrategyGenerator />
          </Card>
          <Card title="Competitor Tracker">
            <CompetitorTracker />
          </Card>
        </main>
      </div>
    </div>
  );
}

export default App;