import React, { useEffect, useState } from 'react';

export default function SensorIdeaPage() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const url = (process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000')
      .replace(/^http/, 'ws') + '/ws/alerts';
    let ws;
    try {
      ws = new WebSocket(url);
      ws.onmessage = (e) => {
        try {
          const msg = JSON.parse(e.data);
          setAlerts((s) => [msg, ...s].slice(0, 20));
        } catch {
          setAlerts((s) => [{ text: e.data }, ...s]);
        }
      };
    } catch (err) {
      setAlerts([{ text: 'WS error: ' + err.message }]);
    }
    return () => ws && ws.close();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-50 p-6">
      <div className="card max-w-2xl w-full">
        <h2 className="text-3xl font-bold text-purple-700 mb-6 flex items-center gap-3">
          <span className="text-4xl">🔍</span> Sensor Idea — Ambient Monitoring
        </h2>
        <p className="text-gray-700 mb-6 leading-relaxed">
          Always-on audio + RF motion detection for distress alerts (on-device ASR for maximum privacy).
        </p>
        <h3 className="text-xl font-semibold text-purple-600 mb-4">Live Alerts</h3>
        <div className="bg-gray-50 rounded-lg p-4 max-h-80 overflow-y-auto border border-purple-100">
          {alerts.length === 0 ? (
            <p className="text-gray-500 italic text-center py-8">No alerts yet...</p>
          ) : (
            <ul className="space-y-3">
              {alerts.map((a, i) => (
                <li key={i} className="p-3 bg-white rounded-md shadow-sm border-l-4 border-purple-400">
                  <span className="font-medium">{a.time || 'Now'}</span>: {a.text || JSON.stringify(a)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}