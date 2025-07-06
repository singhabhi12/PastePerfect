import { useEffect, useState } from 'react';

const TextFormatter = ({ inputText, format, apiKey, onFormattedTextChange }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!inputText) {
      onFormattedTextChange('');
      setError(null);
      return;
    }

    if (!apiKey) {
      onFormattedTextChange('⚠️ Please enter your OpenAI API key above to use AI-powered formatting');
      setError('API key required');
      return;
    }

    const formatText = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await fetch('/api/format-text', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            text: inputText,
            format: format,
            apiKey: apiKey,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.details || 'Failed to format text');
        }

        const data = await response.json();
        onFormattedTextChange(data.formattedText);
      } catch (err) {
        console.error('Formatting error:', err);
        setError(err.message);
        onFormattedTextChange(`❌ Error formatting text: ${err.message}\n\nPlease check your API key and try again.`);
      } finally {
        setIsLoading(false);
      }
    };

    // Debounce the API calls to avoid too many requests
    const timeoutId = setTimeout(formatText, 1000);
    
    return () => clearTimeout(timeoutId);
  }, [inputText, format, apiKey, onFormattedTextChange]);

  // Show loading indicator
  useEffect(() => {
    if (isLoading) {
      onFormattedTextChange('🤖 AI is formatting your text...\n\nPlease wait a moment.');
    }
  }, [isLoading, onFormattedTextChange]);

  // This component doesn't render anything visible
  return null;
};

export default TextFormatter; 