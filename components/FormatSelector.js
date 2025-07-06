const FormatSelector = ({ selectedFormat, onFormatChange }) => {
  const formats = [
    {
      id: 'notion',
      name: 'Notion',
      description: 'Markdown-friendly for Notion pages',
      icon: '🗂️',
      features: ['Markdown headers', 'Dash bullets', 'Block-ready']
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      description: 'Chat-friendly formatting for WhatsApp',
      icon: '💬',
      features: ['Bold/italic headers', 'Clean bullets', 'Message-ready']
    },
    {
      id: 'msword',
      name: 'MS Word',
      description: 'Optimized for Microsoft Word documents',
      icon: '📄',
      features: ['Headings', 'Bullets', 'Numbered lists', 'Docx-friendly']
    },
    {
      id: 'gdocs',
      name: 'Google Docs',
      description: 'Optimized for Google Docs',
      icon: '📃',
      features: ['Headings', 'Bullets', 'Numbered lists', 'Docs-friendly']
    },
    {
      id: 'plain',
      name: 'Plain Text',
      description: 'Clean text with no special formatting',
      icon: '📑',
      features: ['No markdown', 'Simple structure', 'Universal']
    }
  ];

  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-800 mb-4">
        🎯 Choose Output Format
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {formats.map((format) => (
          <div
            key={format.id}
            onClick={() => onFormatChange(format.id)}
            className={`
              p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-md
              ${selectedFormat === format.id 
                ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200' 
                : 'border-gray-200 bg-white hover:border-gray-300'
              }
            `}
          >
            <div className="flex items-start space-x-3">
              <span className="text-2xl">{format.icon}</span>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">
                  {format.name}
                </h4>
                <p className="text-sm text-gray-600 mb-2">
                  {format.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {format.features.map((feature, index) => (
                    <span
                      key={index}
                      className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              {selectedFormat === format.id && (
                <div className="text-blue-500">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {/* Format Preview */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          <strong>Selected:</strong> {formats.find(f => f.id === selectedFormat)?.name || 'None'} - {formats.find(f => f.id === selectedFormat)?.description}
        </p>
      </div>
    </div>
  );
};

export default FormatSelector; 