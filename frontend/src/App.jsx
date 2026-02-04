import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
// Import your page components (adjust names/paths if needed)
import CantoneseAPIPage from './pages/CantoneseAPIPage';
import SensorIdeaPage from './pages/SensorIdeaPage';
import GlassesPlanPage from './pages/GlassesPlanPage';
// If you have CombinedBiometricsSensor or others, import them too

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        {/* Modern sticky navbar */}
        <nav className="bg-white/70 backdrop-blur-lg border-b border-indigo-100/50 shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo / Brand */}
              <Link to="/" className="flex items-center space-x-2">
                <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  CantoVoice
                </span>
              </Link>

              {/* Navigation links */}
              <div className="flex space-x-8">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-gray-700 hover:text-indigo-600'}`
                  }
                >
                  Home
                </NavLink>
                <NavLink
                  to="/api"
                  className={({ isActive }) =>
                    `font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-gray-700 hover:text-indigo-600'}`
                  }
                >
                  API Test
                </NavLink>
                <NavLink
                  to="/sensor"
                  className={({ isActive }) =>
                    `font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-gray-700 hover:text-indigo-600'}`
                  }
                >
                  Sensors
                </NavLink>
                <NavLink
                  to="/glasses"
                  className={({ isActive }) =>
                    `font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-gray-700 hover:text-indigo-600'}`
                  }
                >
                  Future
                </NavLink>
              </div>
            </div>
          </div>
        </nav>

        {/* Main content area */}
        <main className="flex-grow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Routes>
              {/* Beautiful Home Page */}
              <Route
                path="/"
                element={
                  <div className="text-center space-y-12">
                    {/* Hero Section */}
                    <div className="py-16 md:py-24">
                      <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6 tracking-tight">
                        Cantonese Speech Reimagined
                      </h1>
                      <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
                        Real-time STT • Natural TTS • Ambient Intelligence • Privacy First
                      </p>
                      <div className="mt-10 flex flex-wrap justify-center gap-6">
                        <Link to="/api" className="btn-primary text-lg px-10 py-4">
                          Try Cantonese API →
                        </Link>
                        <Link to="/sensor" className="btn-outline text-lg px-10 py-4">
                          Explore Sensors
                        </Link>
                      </div>
                    </div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="card">
                        <div className="text-6xl mb-6">🎤</div>
                        <h3 className="text-2xl font-bold text-indigo-700 mb-4">Speech-to-Text</h3>
                        <p className="text-gray-600">
                          Lightning-fast Cantonese transcription with dialect awareness.
                        </p>
                      </div>
                      <div className="card">
                        <div className="text-6xl mb-6">🔊</div>
                        <h3 className="text-2xl font-bold text-purple-700 mb-4">Text-to-Speech</h3>
                        <p className="text-gray-600">
                          Natural, expressive Cantonese voices with emotion control.
                        </p>
                      </div>
                      <div className="card">
                        <div className="text-6xl mb-6">🧠</div>
                        <h3 className="text-2xl font-bold text-pink-700 mb-4">Ambient AI</h3>
                        <p className="text-gray-600">
                          Always-listening sensors with on-device processing.
                        </p>
                      </div>
                    </div>
                  </div>
                }
              />

              {/* Your other pages */}
              <Route path="/api" element={<CantoneseAPIPage />} />
              <Route path="/sensor" element={<SensorIdeaPage />} />
              <Route path="/glasses" element={<GlassesPlanPage />} />
            </Routes>
          </div>
        </main>

        {/* Simple footer */}
        <footer className="bg-white/80 border-t border-indigo-100 py-8 mt-auto">
          <div className="max-w-7xl mx-auto px-4 text-center text-gray-600">
            © {new Date().getFullYear()} CantoVoice • Made with ❤️ in Hong Kong
          </div>
        </footer>
      </div>
    </Router>
  );
}