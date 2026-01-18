import React, { useState } from 'react';
import axios from 'axios';
import './App.css'

function App() {
  const [url, setUrl] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheck = async () => {
    if (!url) return alert('Please enter a URL');
    setLoading(true);
    setError('');
    setResults([]);

    try {
      const { data } = await axios.post('http://localhost:5000/api/plagiarism/check', { url });
      if (data.success) setResults(data.results);
      else setError('No results found');
    } catch (err) {
      setError('Error checking content');
    }
    setLoading(false);
  };

  return (
    <div className='checker'>
      <h1>The world's most trusted</h1>
      <h1>plagiarism checker</h1>
      <p>Check your content for originality and detect potential plagiarism</p>

      <div className="input-wrapper">
        <span className="plus-icon">+</span>
        <input type="text" placeholder="Enter website URL" value={url} onChange={(e) => setUrl(e.target.value)} />
      </div>

      <button onClick={handleCheck} disabled={loading}>
        {loading ? 'Checking...' : 'CHECK'}
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div className='checker-result' >
        {results.length === 0 && !loading && <p>No duplicates found yet.</p>}

        {results.map(({ duplicateUrl, matchedParagraph, similarity }, i) => (
          <div key={i} >
            <a href={duplicateUrl} target="_blank" rel="noopener noreferrer">{duplicateUrl}</a>
            <p><b>Similarity:</b> {similarity}</p>
            <p><b>Matched Paragraph:</b> {matchedParagraph}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
