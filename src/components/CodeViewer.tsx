import React, { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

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
    <div className="space-y-6">
      {/* Code Block */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative group"
      >
        {/* Background glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />

        <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden shadow-2xl border border-gray-700 group-hover:border-purple-500 transition-colors">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-4 flex items-center justify-between border-b border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-3 text-gray-400 font-mono text-sm">C Program</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopy}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-4 py-2 rounded-lg transition-all duration-200 font-semibold text-sm"
              title="Copy code"
            >
              {copied ? (
                <>
                  <Check size={18} />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={18} />
                  <span>Copy</span>
                </>
              )}
            </motion.button>
          </div>

          {/* Code Content */}
          <div className="p-6 overflow-x-auto custom-scrollbar">
            <pre className="text-gray-100 font-mono text-sm leading-relaxed">
              <code>{code}</code>
            </pre>
          </div>
        </div>
      </motion.div>

      {/* Output Block */}
      {output && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="group relative"
        >
          {/* Background glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />

          <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden shadow-2xl border border-gray-700 group-hover:border-green-500 transition-colors">
            {/* Header */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-4 flex items-center gap-3 border-b border-gray-700">
              <Terminal size={20} className="text-green-400" />
              <span className="text-gray-300 font-semibold">Program Output</span>
            </div>

            {/* Output Content */}
            <div className="p-6 overflow-x-auto custom-scrollbar">
              <pre className="text-green-400 font-mono text-sm whitespace-pre-wrap leading-relaxed">
                {output}
              </pre>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
