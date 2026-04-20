import { useState } from 'react';

function App() {
  const [kannadaText, setKannadaText] = useState('ನಮಸ್ಕಾರ, ನಿಮ್ಮ ಹೆಸರು ಏನು?');
  const [englishText, setEnglishText] = useState('');
  const [status, setStatus] = useState('Ready to translate');

  const handleTranslate = async () => {
    setStatus('Translating...');

    try {
      const response = await fetch('http://localhost:5000/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: kannadaText })
      });

      const data = await response.json();
      if (!response.ok) {
        setEnglishText('Error: ' + (data.error || 'Unable to translate'));
        setStatus('Translation failed');
        return;
      }

      setEnglishText(data.translation);
      setStatus('Translation complete');
    } catch (error) {
      setEnglishText('Error: ' + error.message);
      setStatus('Backend unreachable');
    }
  };

  return (
    <div className="app-shell">
      <div className="card">
        <header>
          <h1>Kannada → English Translator</h1>
          <p>Enter Kannada text and click translate to see a simple English conversion.</p>
        </header>

        <div className="translator-grid">
          <div>
            <label htmlFor="kannada">Kannada text</label>
            <textarea
              id="kannada"
              value={kannadaText}
              onChange={(e) => setKannadaText(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="english">English translation</label>
            <textarea id="english" value={englishText} readOnly />
          </div>
        </div>

        <button onClick={handleTranslate}>Translate</button>
        <div className="status">{status}</div>
      </div>
    </div>
  );
}

export default App;
