import Head from "next/head";
import { useState, useCallback } from "react";
import FormatSelector from "../components/FormatSelector";
import CopyButton from "../components/CopyButton";

export default function PastePerfect() {
  const [inputText, setInputText] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("ios-notes");
  const [formattedText, setFormattedText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleTextChange = useCallback((text) => {
    setInputText(text);
  }, []);

  const handleFormatChange = useCallback((format) => {
    setSelectedFormat(format);
  }, []);

  const handleFormattedTextChange = useCallback((text) => {
    setFormattedText(text);
  }, []);

  const handleFormatText = useCallback(async () => {
    if (!inputText.trim()) {
      setFormattedText("Please enter some text to format first.");
      return;
    }

    setIsLoading(true);
    setFormattedText("🤖 AI is formatting your text...\n\nPlease wait a moment.");

    try {
      const response = await fetch('/api/format-text', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: inputText,
          format: selectedFormat,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details || 'Failed to format text');
      }

      const data = await response.json();
      setFormattedText(data.formattedText);
    } catch (error) {
      console.error('Formatting error:', error);
      setFormattedText(`❌ Error formatting text: ${error.message}\n\nPlease try again.`);
    } finally {
      setIsLoading(false);
    }
  }, [inputText, selectedFormat]);

  return (
    <>
      <Head>
        <title>Paste Perfect - Clean AI Text for Notes & Notion</title>
        <meta name="description" content="Transform messy AI-generated text into perfectly formatted content for iOS Notes, macOS Notes, and Notion" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Paste Perfect
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Transform messy AI-generated text into perfectly formatted content for your favorite apps
              </p>
            </div>
          </div>
        </header>



        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="space-y-8">
            
            {/* Step 1: Choose Format */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                🎯 Step 1: Choose Your Target App
              </h2>
              <p className="text-gray-600 mb-6">
                Select where you want to paste the formatted text
              </p>
              <FormatSelector 
                selectedFormat={selectedFormat}
                onFormatChange={handleFormatChange}
              />
            </div>

            {/* Step 2: Input Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                📋 Step 2: Paste Your AI Text
              </h2>
              <p className="text-gray-600 mb-4">
                Copy and paste text from ChatGPT, Claude, Perplexity, or any AI tool
              </p>
              <textarea
                value={inputText}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder="Paste your AI-generated text here... &#10;&#10;For example:&#10;# Main Heading&#10;This is some content with **bold text**.&#10;&#10;## Subheading&#10;- Bullet point one&#10;- Bullet point two&#10;  - Nested bullet&#10;&#10;### Another heading&#10;More content here..."
                className="w-full h-64 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
              />
              
              {/* Format Button */}
              <div className="mt-6 flex justify-center">
                <button
                  onClick={handleFormatText}
                  disabled={!inputText.trim() || isLoading}
                  className={`
                    px-8 py-3 rounded-lg font-semibold text-white text-lg transition-all duration-200 flex items-center space-x-3
                    ${!inputText.trim() || isLoading 
                      ? 'bg-gray-300 cursor-not-allowed' 
                      : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg transform hover:scale-105'
                    }
                  `}
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                      </svg>
                      <span>Formatting...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                      <span>🚀 Format My Text</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Step 3: Output Section */}
            {formattedText && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  ✨ Step 3: Your Formatted Text
                </h2>
                <p className="text-gray-600 mb-4">
                  Clean, properly formatted text ready for pasting into your chosen app
                </p>
                <div className="relative">
                  <textarea
                    value={formattedText}
                    readOnly
                    placeholder="Your formatted text will appear here..."
                    className="w-full h-64 p-4 border border-gray-300 rounded-lg resize-none bg-gray-50 font-mono text-sm"
                  />
                  <CopyButton text={formattedText} />
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200 mt-16">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="text-center text-gray-600">
              <p className="mb-2">Made with ❤️ for better text formatting</p>
              <p className="text-sm">Perfect for iOS Notes, macOS Notes, and Notion</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
