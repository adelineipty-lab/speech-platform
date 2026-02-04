import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
// Comment out missing pages for now - uncomment when you create them
// import CantoneseAPIPage from './pages/CantoneseAPIPage';
// import SensorIdeaPage from './pages/SensorIdeaPage';
// import GlassesPlanPage from './pages/GlassesPlanPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Navigation */}
        <nav className="bg-white shadow-sm sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <Link to="/" className="text-2xl font-bold text-indigo-600">
                CantoVoice
              </Link>
              <div className="flex space-x-8">
                <Link to="/" className="text-gray-700 hover:text-indigo-600">
                  Home
                </Link>
                <Link to="/api" className="text-gray-700 hover:text-indigo-600">
                  API
                </Link>
                <Link to="/sensor" className="text-gray-700 hover:text-indigo-600">
                  Sensors
                </Link>
                <Link to="/glasses" className="text-gray-700 hover:text-indigo-600">
                  Future
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Routes>
            <Route
              path="/"
              element={
                <div className="text-center">
                  <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-6">
                    Cantonese Speech Reimagined
                  </h1>
                  <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
                    Real-time STT • Natural TTS • Ambient Intelligence • Privacy First
                  </p>

                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="card">
                      <h3 className="text-2xl font-bold text-indigo-700 mb-4">Speech-to-Text</h3>
                      <p className="text-gray-600">Fast & accurate Cantonese transcription</p>
                    </div>
                    <div className="card">
                      <h3 className="text-2xl font-bold text-purple-700 mb-4">Text-to-Speech</h3>
                      <p className="text-gray-600">Natural, expressive Cantonese voices</p>
                    </div>
                    <div className="card">
                      <h3 className="text-2xl font-bold text-pink-700 mb-4">Ambient AI</h3>
                      <p className="text-gray-600">Privacy-first smart monitoring</p>
                    </div>
                  </div>
                </div>
              }
            />

            {/* Comment out until files exist */}
            {/* <Route path="/api" element={<CantoneseAPIPage />} /> */}
            {/* <Route path="/sensor" element={<SensorIdeaPage />} /> */}
            {/* <Route path="/glasses" element={<GlassesPlanPage />} /> */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;