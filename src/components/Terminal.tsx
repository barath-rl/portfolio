import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, RotateCcw, CornerDownLeft, HelpCircle } from 'lucide-react';
import { personalInfo, experience, projects, skillCategories } from '../data/portfolioData';

interface TerminalEntry {
  id: string;
  command: string;
  output: React.ReactNode;
  timestamp: string;
}

const AVAILABLE_COMMANDS = [
  { cmd: 'help', desc: 'Display all available terminal commands & syntax' },
  { cmd: 'whoami', desc: 'Verify identity and engineering credentials' },
  { cmd: 'about', desc: 'Editorial summary, geographic node & role profile' },
  { cmd: 'projects', desc: 'List production AI systems with direct links' },
  { cmd: 'playground', desc: 'Navigate to live Floorplan CAD AI playground' },
  { cmd: 'skills', desc: 'Display verified technical stack matrix' },
  { cmd: 'experience', desc: 'Show Opal Minds AI internship & accomplishments' },
  { cmd: 'contact', desc: 'Display verified communication channels' },
  { cmd: 'stack', desc: 'Print active core architectural toolkit' },
  { cmd: 'clear', desc: 'Clear the terminal screen buffer' },
];

export const Terminal: React.FC = () => {
  const [inputVal, setInputVal] = useState<string>('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 'init-1',
      command: 'whoami',
      output: (
        <div className="space-y-1">
          <div className="text-white font-bold text-sm tracking-wide">{personalInfo.name.toUpperCase()}</div>
          <div className="text-cyan-400 text-xs">// {personalInfo.role.toUpperCase()} // AUTONOMOUS SYSTEMS &amp; LLMS</div>
        </div>
      ),
      timestamp: '12:00:00',
    },
    {
      id: 'init-2',
      command: 'status',
      output: (
        <div className="text-emerald-400 font-mono text-xs flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>ALL REPOSITORIES ONLINE • FASTAPI INFERENCE RUNNING • TYPE 'help' FOR COMMANDS</span>
        </div>
      ),
      timestamp: '12:00:01',
    },
  ]);

  const [commandHistory, setCommandHistory] = useState<string[]>(['whoami', 'status']);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const terminalEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Auto-scroll on new entries
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const scrollToAnchor = (anchor: string) => {
    const el = document.querySelector(anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCommandExecution = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const cmdLower = trimmed.toLowerCase();
    const now = new Date().toLocaleTimeString();

    // Update command history for up/down arrows
    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    if (cmdLower === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    let outputNode: React.ReactNode = null;

    switch (cmdLower) {
      case 'help':
        outputNode = (
          <div className="space-y-2 font-mono text-xs">
            <div className="text-cyan-300 font-bold mb-1">// AVAILABLE SYSTEM COMMANDS:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
              {AVAILABLE_COMMANDS.map((item) => (
                <div key={item.cmd} className="flex items-baseline gap-2">
                  <span className="text-cyan-400 font-semibold w-24 shrink-0">$ {item.cmd}</span>
                  <span className="text-slate-400 text-[11px]">{item.desc}</span>
                </div>
              ))}
            </div>
            <div className="text-slate-500 text-[10px] pt-1">
              Tip: Press Up/Down arrows to cycle through previous commands.
            </div>
          </div>
        );
        break;

      case 'whoami':
        outputNode = (
          <div className="space-y-1 font-mono text-xs">
            <div className="text-white font-bold">{personalInfo.name}</div>
            <div className="text-cyan-400">{personalInfo.role}</div>
            <div className="text-slate-400">{personalInfo.location}</div>
            <div className="text-slate-500 text-[11px]">// Identity verified via cryptographic key</div>
          </div>
        );
        break;

      case 'about':
        outputNode = (
          <div className="space-y-2 font-mono text-xs">
            <div className="text-cyan-300 font-bold">// PROFESSIONAL PROFILE:</div>
            <p className="text-slate-300 font-sans leading-relaxed text-xs sm:text-sm">
              {personalInfo.summary}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="text-slate-500 text-[11px]">Primary vectors:</span>
              {personalInfo.coreAreas.slice(0, 5).map((a) => (
                <span key={a} className="px-2 py-0.5 rounded bg-white/[0.04] text-cyan-300 text-[10px]">
                  {a}
                </span>
              ))}
            </div>
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="space-y-3 font-mono text-xs">
            <div className="text-cyan-300 font-bold">// DEPLOYED PRODUCTION WORK:</div>
            <div className="space-y-2.5">
              {projects.map((p) => (
                <div key={p.id} className="p-2.5 rounded bg-black/40 border border-white/5 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-semibold">
                      [{p.number}] {p.title}
                    </span>
                    <button
                      onClick={() => scrollToAnchor('#work')}
                      className="text-cyan-400 hover:text-white underline text-[10px] cursor-pointer"
                    >
                      [View in Portfolio]
                    </button>
                  </div>
                  <p className="text-slate-400 text-[11px] font-sans">{p.shortDescription}</p>
                  <div className="text-cyan-400/80 text-[10px]">
                    Stack: {p.technologies.join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case 'playground':
        scrollToAnchor('#playground');
        outputNode = (
          <div className="font-mono text-xs text-emerald-400">
            Navigating viewport to Floorplan AI Live Playground...
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="space-y-3 font-mono text-xs">
            <div className="text-cyan-300 font-bold">// VERIFIED TECHNICAL SKILLSET:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillCategories.map((cat) => (
                <div key={cat.title} className="p-2 rounded bg-black/40 border border-white/5">
                  <span className="text-cyan-400 font-semibold block mb-1">{cat.title}:</span>
                  <span className="text-slate-300 text-[11px]">{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case 'experience':
        outputNode = (
          <div className="space-y-2 font-mono text-xs">
            <div className="text-cyan-300 font-bold">// CHRONOLOGICAL EXPERIENCE:</div>
            <div className="p-3 rounded bg-black/40 border border-white/5 space-y-1.5">
              <div className="flex items-center justify-between text-white font-semibold">
                <span>{experience.role} @ {experience.company}</span>
                <span className="text-cyan-400 text-[11px]">{experience.period}</span>
              </div>
              <ul className="space-y-1 text-slate-300 font-sans text-xs pt-1">
                {experience.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-cyan-400 font-mono">+</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
        break;

      case 'contact':
        outputNode = (
          <div className="space-y-2 font-mono text-xs">
            <div className="text-cyan-300 font-bold">// TRANSMISSION CHANNELS:</div>
            <div className="space-y-1">
              <div>
                <span className="text-slate-500">Email:</span>{' '}
                <a href={personalInfo.links.email} className="text-cyan-300 hover:underline">
                  barathrl.ai@gmail.com
                </a>
              </div>
              <div>
                <span className="text-slate-500">LinkedIn:</span>{' '}
                <a
                  href={personalInfo.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-300 hover:underline"
                >
                  linkedin.com/in/barath-rl
                </a>
              </div>
              <div>
                <span className="text-slate-500">GitHub:</span>{' '}
                <a
                  href={personalInfo.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-300 hover:underline"
                >
                  github.com/barath-rl
                </a>
              </div>
            </div>
          </div>
        );
        break;

      case 'stack':
        outputNode = (
          <div className="space-y-1 font-mono text-xs text-slate-200">
            <div className="text-cyan-400 font-semibold">// PRODUCTION TOOLKIT:</div>
            <div>Python • LangChain • LangGraph • RAG • FastAPI • PostgreSQL • Qwen 3.5 • Mistral Large • DETR/YOLO</div>
          </div>
        );
        break;

      case 'status':
        outputNode = (
          <div className="space-y-1 font-mono text-xs">
            <div className="text-emerald-400">STATUS: ACTIVE // ALL INFERENCE CORES HEALTHY</div>
            <div className="text-slate-400">Environment: Production AI Engineering Node</div>
            <div className="text-slate-500">Location: [10.7905° N, 78.7047° E] Trichy, IN</div>
          </div>
        );
        break;

      case 'date':
        outputNode = (
          <div className="font-mono text-xs text-slate-300">
            {new Date().toUTCString()}
          </div>
        );
        break;

      default:
        outputNode = (
          <div className="space-y-1 font-mono text-xs text-rose-400">
            <div>Command not recognized: "{trimmed}"</div>
            <div className="text-slate-400 text-[11px]">
              Type <button onClick={() => handleQuickRun('help')} className="text-cyan-400 underline cursor-pointer">help</button> to view all available commands.
            </div>
          </div>
        );
        break;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: `entry-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        command: trimmed,
        output: outputNode,
        timestamp: now,
      },
    ]);

    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCommandExecution(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInputVal(commandHistory[nextIndex] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInputVal('');
      } else {
        setHistoryIndex(nextIndex);
        setInputVal(commandHistory[nextIndex] || '');
      }
    }
  };

  const handleQuickRun = (cmd: string) => {
    handleCommandExecution(cmd);
    inputRef.current?.focus();
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="w-full max-w-4xl mx-auto rounded-xl border border-white/[0.1] bg-[#05070c] shadow-2xl overflow-hidden font-mono cursor-text"
    >
      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#080b12] border-b border-white/[0.06] select-none">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
          <span className="text-xs text-slate-400 font-mono ml-2 flex items-center gap-1.5">
            <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
            barath@ai-node-terminal: ~ (interactive session)
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>PORT: 8000</span>
        </div>
      </div>

      {/* Terminal Output Log Stream */}
      <div className="p-5 sm:p-6 min-h-[300px] max-h-[460px] overflow-y-auto space-y-4 text-xs sm:text-sm select-text">
        {history.map((entry) => (
          <div key={entry.id} className="space-y-1.5 leading-relaxed">
            {/* Command Line */}
            <div className="flex items-center gap-2 text-cyan-400 font-semibold">
              <span className="text-slate-500 text-[10px]">[{entry.timestamp}]</span>
              <span>barath@ai:~$</span>
              <span className="text-white">{entry.command}</span>
            </div>

            {/* Output Rendering */}
            <div className="pl-4 border-l border-white/[0.08] text-slate-200">
              {entry.output}
            </div>
          </div>
        ))}

        {/* Active Command Prompt Input Line */}
        <div className="flex items-center gap-2 pt-2 text-cyan-400">
          <span>barath@ai:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help' for commands..."
            className="flex-1 bg-transparent text-white font-mono text-xs sm:text-sm focus:outline-none placeholder:text-slate-600 caret-cyan-400"
            aria-label="Terminal command prompt"
            autoFocus
          />
          <button
            onClick={() => handleCommandExecution(inputVal)}
            className="text-slate-500 hover:text-cyan-400 transition-colors p-1"
            title="Execute command"
            type="button"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        <div ref={terminalEndRef} />
      </div>

      {/* Quick Interactive Command Bar & Guide */}
      <div className="p-3 bg-[#030509] border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs select-none">
        <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
          <HelpCircle className="w-3 h-3 text-cyan-500" />
          <span>QUICK COMMANDS:</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {['help', 'whoami', 'projects', 'playground', 'skills', 'experience', 'contact'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleQuickRun(cmd)}
              className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer text-[11px]"
              type="button"
            >
              <span className="text-cyan-500 mr-1">$</span>
              {cmd}
            </button>
          ))}

          <button
            onClick={() => handleCommandExecution('clear')}
            className="p-1 rounded bg-white/[0.04] border border-white/10 hover:border-slate-500 text-slate-400 hover:text-white cursor-pointer ml-1"
            title="Clear terminal screen"
            type="button"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};