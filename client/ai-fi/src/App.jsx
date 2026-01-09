import React, { useState } from 'react';
import './App.css';

function App() {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerateImage = async (e) => {
    e.preventDefault();
    // Prevent submission if already loading or prompt is empty
    if (isLoading || !prompt.trim()) {
      return;
    }

    // Set loading state and clear previous results
    setIsLoading(true);
    setImageUrl('');
    setError(null);

    try {
      const response = await fetch('https://flask-hello-world-ztzg.onrender.com/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        // Try to parse error message from response, otherwise use a generic one
        const errorData = await response.json().catch(() => ({ message: 'An unknown server error occurred.' }));
        throw new Error(errorData.message || `HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();

      if (data && data.image_url) {
        setImageUrl(data.image_url);
      } else {
        throw new Error('Invalid response from the server. Image URL not found.');
      }
    } catch (err) {
      console.error('Image generation failed:', err);
      setError(err.message || 'Failed to generate image. Please check the console and try again.');
    } finally {
      // Always turn off loading state once the process is complete
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>AI-FI</h1>
        <p>Text-to-Image Generation</p>
      </header>
      <main>
        <form onSubmit={handleGenerateImage} className="prompt-form">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="A futuristic cityscape at sunset, with flying cars..."
            disabled={isLoading}
            aria-label="Image generation prompt"
            required
          />
          <button type="submit" disabled={isLoading || !prompt.trim()}>
            {isLoading ? 'Generating...' : 'Generate Image'}
          </button>
        </form>

        <section className="output-section" aria-live="polite">
          <div className="image-container">
            {isLoading && (
              <div className="loading-overlay">
                <div className="spinner"></div>
                <p>Generating your image, please wait...</p>
              </div>
            )}
            {error && (
              <div className="error-message">
                <p><strong>Error:</strong> {error}</p>
              </div>
            )}
            {!isLoading && imageUrl && (
              <img src={imageUrl} alt={prompt} className="generated-image" />
            )}
            {!isLoading && !imageUrl && !error && (
                <div className="placeholder">
                    <p>Your generated image will appear here.</p>
                </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;