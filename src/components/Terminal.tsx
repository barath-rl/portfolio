import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, RotateCcw } from 'lucide-react';
import { personalInfo, terminalSnippets } from '../data/portfolioData';

interface TerminalLine {
  type: 'command' | 'output' | 'comment';
  text: string;
}

export const Terminal: React.FC = () => {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(true);
  const terminalEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let isCancelled = false;

    const runSequence = async () => {
      setLines([]);
      setIsTyping(true);

      for (const item of terminalSnippets) {
        if (isCancelled) return;

        // Add command
        setLines((prev) => [
          ...prev,
          { type: 'command', text: `barath@ai:~$ ${item.command}` },
        ]);

        await new Promise((r) => setTimeout(r, 450));
        if (isCancelled) return;

        // Add output
        setLines((prev) => [
          ...prev,
          { type: 'output', text: item.output },
        ]);

        if (item.comment) {
          setLines((prev) => [
            ...prev,
            { type: 'comment', text: item.comment },
          ]);
        }

        await new Promise((r) => setTimeout(r, 350));
      }

      setIsTyping(false);
    };

    runSequence();

    return () => {
      isCancelled = true;
    };
  }, []);

  const handleRunCommand = (cmd: string) => {
    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    let out = '';
    let comment = '';
    if (cmd === 'whoami') {
      out = personalInfo.name;
      comment = '// Name verified';
    } else if (cmd === 'role') {
      out = personalInfo.role;
      comment = '// Primary specialization';
    } else if (cmd === 'stack') {
      out = 'Python • LangChain • LangGraph • RAG • FastAPI • PostgreSQL • LLMs';
      comment = '// Production toolkit';
    } else if (cmd === 'status') {
      out = 'BUILDING INTELLIGENT SYSTEMS...';
      comment = '// Real-time inference active';
    } else if (cmd === 'summary') {
      out = personalInfo.summary;
    }

    setLines((prev) => [
      ...prev,
      { type: 'command', text: `barath@ai:~$ ${cmd}` },
      { type: 'output', text: out },
      ...(comment ? [{ type: 'comment' as const, text: comment }] : []),
    ]);

    setTimeout(() => {
      terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <div className="w-full max-w-4xl mx-auto rounded-xl border border-white/[0.1] bg-[#05070c] shadow-2xl overflow-hidden font-mono">
      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#080b12] border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
          <span className="text-xs text-slate-400 font-mono ml-2 flex items-center gap-1.5">
            <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
            barath@ai-node-workspace: ~
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>PORT: 8000</span>
        </div>
      </div>

      {/* Terminal Body */}
      <div className="p-5 sm:p-6 min-h-[300px] max-h-[420px] overflow-y-auto space-y-3 text-xs sm:text-sm">
        {lines.map((line, idx) => (
          <div key={idx} className="leading-relaxed">
            {line.type === 'command' && (
              <span className="text-cyan-400 font-semibold">{line.text}</span>
            )}
            {line.type === 'output' && (
              <div className="text-slate-100 font-medium pl-4 py-0.5 whitespace-pre-wrap">
                {line.text}
              </div>
            )}
            {line.type === 'comment' && (
              <div className="text-slate-500 italic pl-4 text-xs font-mono">
                {line.text}
              </div>
            )}
          </div>
        ))}

        {/* Blinking cursor */}
        <div className="flex items-center gap-2 text-cyan-400">
          <span>barath@ai:~$</span>
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="inline-block w-2 h-4 bg-cyan-400"
          />
        </div>

        <div ref={terminalEndRef} />
      </div>

      {/* Quick Interactive Command Bar */}
      <div className="p-3 bg-[#030509] border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
          <span>TRY COMMAND:</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {['whoami', 'role', 'stack', 'status', 'summary'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleRunCommand(cmd)}
              disabled={isTyping}
              className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer text-[11px]"
            >
              <span className="text-cyan-500 mr-1">$</span>
              {cmd}
            </button>
          ))}
          <button
            onClick={() => handleRunCommand('clear')}
            className="p-1 rounded bg-white/[0.04] border border-white/10 hover:border-slate-500 text-slate-400 hover:text-white cursor-pointer ml-1"
            title="Clear output"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
