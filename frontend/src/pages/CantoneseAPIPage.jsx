import React, { useState } from 'react';

export default function CantoneseAPIPage() {
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);

  async function runTranscribe() {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.REACT_APP_STT_URL}/transcribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audioUrl: 'sample-audio-url-or-base64' })
      });
      const data = await res.json();
      setTranscript(data.text || JSON.stringify(data));
    } catch (err) {
      setTranscript('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-6 space-y-4">
        <h2 className="text-2xl font-bold text-blue-600 flex items-center">
          <span className="mr-2">🎤</span> Cantonese STT / API
        </h2>
        <p className="text-gray-600">STT backend: {process.env.REACT_APP_STT_URL}</p>
        <button
          onClick={runTranscribe}
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? 'Transcribing…' : 'Run Transcribe'}
        </button>
        <pre className="bg-gray-100 p-4 rounded-md overflow-auto text-sm text-gray-800">
          {transcript || 'No transcript yet...'}
        </pre>
      </div>
    </div>
  );
}