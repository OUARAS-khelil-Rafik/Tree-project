import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Terminal, Play } from 'lucide-react';

interface CodeViewerProps {
  code: string;
  output?: string;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({ code, output }) => {
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(true);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Code Block */}
      <div className="code-block overflow-hidden">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-gray-800 to-gray-900 border-b border-gray-700/50">
          <div className="flex items-center gap-3">
            {/* Traffic Light Dots */}
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Terminal size={14} />
              <span>main.c</span>
            </div>
          </div>
          
          <motion.button
            onClick={handleCopy}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 text-purple-300 transition-all duration-200"
            title="Copy code"
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center gap-2"
                >
                  <Check size={16} className="text-green-400" />
                  <span className="text-sm text-green-400">Copied!</span>
                </motion.div>
              ) : (
                <motion.div
                  key="copy"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center gap-2"
                >
                  <Copy size={16} />
                  <span className="text-sm">Copy</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
        
        {/* Code Content */}
        <div className="p-4 md:p-6 overflow-x-auto">
          <pre className="text-gray-100 font-mono text-xs md:text-sm leading-relaxed">
            <code>{code}</code>
          </pre>
        </div>
      </div>

      {/* Output Block */}
      {output && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl overflow-hidden border border-green-500/20 bg-gradient-to-br from-green-500/5 to-emerald-500/5"
        >
          {/* Output Header */}
          <div 
            className="flex items-center justify-between px-4 py-2 bg-green-500/10 border-b border-green-500/20 cursor-pointer"
            onClick={() => setShowOutput(!showOutput)}
          >
            <div className="flex items-center gap-2 text-green-400">
              <motion.div
                animate={{ rotate: showOutput ? 0 : -90 }}
                transition={{ duration: 0.2 }}
              >
                <Play size={14} fill="currentColor" />
              </motion.div>
              <span className="font-semibold text-sm">Program Output</span>
            </div>
            <motion.span 
              className="text-xs text-green-400/60"
              animate={{ opacity: showOutput ? 1 : 0.5 }}
            >
              {showOutput ? 'Click to collapse' : 'Click to expand'}
            </motion.span>
          </div>
          
          {/* Output Content */}
          <AnimatePresence>
            {showOutput && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="p-4 md:p-5">
                  <pre className="text-gray-200 font-mono text-xs md:text-sm whitespace-pre-wrap leading-relaxed">
                    {output}
                  </pre>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};
