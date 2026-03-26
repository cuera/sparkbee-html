'use client';

import React, { useState } from 'react';

interface CodeBlockProps {
  readonly code: string;
}

const KEYWORDS = ['void', 'int', 'long', 'float', 'double', 'char', 'boolean', 'byte', 'if', 'else', 'for', 'while', 'return', 'include', 'define'];
const BUILTINS = ['pinMode', 'digitalWrite', 'digitalRead', 'analogWrite', 'analogRead', 'delay', 'delayMicroseconds', 'Serial', 'begin', 'print', 'println', 'tone', 'noTone', 'pulseIn', 'HIGH', 'LOW', 'INPUT', 'OUTPUT', 'setup', 'loop'];

function highlightArduino(code: string): string {
  return code
    .replace(/\/\/.*$/gm, match => `<span class="text-[#78909C]">${match}</span>`)
    .replace(/(".*?")/g, '<span class="text-[#81C784]">$1</span>')
    .replace(/\b(\d+)\b/g, '<span class="text-[#CE93D8]">$1</span>')
    .replace(new RegExp(`\\b(${KEYWORDS.join('|')})\\b`, 'g'), '<span class="text-[#64B5F6]">$1</span>')
    .replace(new RegExp(`\\b(${BUILTINS.join('|')})\\b`, 'g'), '<span class="text-[#FFB74D]">$1</span>');
}

export default function CodeBlock({ code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.split('\n');

  return (
    <div className="relative rounded-lg overflow-hidden" style={{ background: '#1B2A4A' }}>
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 text-[10px] px-2.5 py-1 rounded-md bg-white/10 text-white/70 hover:bg-white/20 hover:text-white transition-all z-10"
      >
        {copied ? '✓ Copied' : '📋 Copy'}
      </button>
      <pre className="p-4 pr-20 overflow-x-auto text-[13px] leading-relaxed font-mono">
        {lines.map((line, i) => (
          <div key={i} className="flex">
            <span className="select-none text-gray-600 w-8 text-right mr-4 flex-shrink-0 text-[11px]">
              {i + 1}
            </span>
            <span
              className="text-[#e0e0e0]"
              dangerouslySetInnerHTML={{ __html: highlightArduino(line) || '&nbsp;' }}
            />
          </div>
        ))}
      </pre>
    </div>
  );
}
