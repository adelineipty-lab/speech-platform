import React, { useState } from 'react';

export default function GlassesPlanPage() {
  const [note, setNote] = useState('');
  const [result, setResult] = useState('');

  async function submitPlan(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/ideas/glasses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ note })
      });
      const data = await res.json();
      setResult('Submitted successfully! ID: ' + (data.id || '—'));
    } catch (err) {
      setResult('Error: ' + err.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-teal-50 p-6">
      <div className="card max-w-2xl w-full">
        <h2 className="text-3xl font-bold text-green-700 mb-6 flex items-center gap-3">
          <span className="text-4xl">🕶️</span> AR Glasses — Future Roadmap
        </h2>
        <p className="text-gray-700 mb-8 leading-relaxed">
          Share your ideas, prototypes, and feature requests for Cantonese-integrated AR glasses.
        </p>

        <form onSubmit={submitPlan} className="space-y-6">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Describe your idea, use case, hardware thoughts, UI suggestions..."
            rows={8}
            className="w-full p-4 border border-gray-300 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none resize-none shadow-sm"
          />
          <button type="submit" className="btn-primary w-full text-lg py-4">
            Submit Idea
          </button>
        </form>

        {result && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-800">
            {result}
          </div>
        )}
      </div>
    </div>
  );
}