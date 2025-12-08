import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeViewerProps {
  code: string;
  output?: string;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({ code, output }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="relative bg-gray-900 rounded-lg overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 p-3 z-10">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg transition-all duration-200 transform hover:scale-105"
            title="Copy code"
          >
            {copied ? (
              <>
                <Check size={18} />
                <span className="text-sm">Copied!</span>
              </>
            ) : (
              <>
                <Copy size={18} />
                <span className="text-sm">Copy</span>
              </>
            )}
          </button>
        </div>
        
        <div className="p-6 pt-14 overflow-x-auto">
          <pre className="text-gray-100 font-mono text-sm leading-relaxed">
            <code>{code}</code>
          </pre>
        </div>
      </div>

      {output && (
        <div className="bg-gray-800 rounded-lg p-4 border-l-4 border-green-500">
          <div className="text-green-400 font-semibold mb-2">Output:</div>
          <pre className="text-gray-200 font-mono text-sm whitespace-pre-wrap">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
};
