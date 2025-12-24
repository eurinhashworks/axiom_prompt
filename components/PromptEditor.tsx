import React from 'react';
import { Sparkles, Terminal } from 'lucide-react';

interface PromptEditorProps {
  value: string;
  onChange: (value: string) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

export const PromptEditor: React.FC<PromptEditorProps> = ({ value, onChange, onAnalyze, isAnalyzing }) => {
  const charCount = value.length;
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      onAnalyze();
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center space-x-2 text-axiom-400">
          <Terminal size={18} />
          <span className="font-mono text-sm font-bold tracking-wide">INPUT_PROMPT</span>
        </div>
        <span className="text-xs text-slate-500 font-mono">{charCount} chars</span>
      </div>
      
      <div className="flex-1 relative group">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Entrez votre prompt brut ici..."
          className="w-full h-full p-6 bg-slate-900 text-slate-200 resize-none focus:outline-none font-mono text-sm leading-relaxed placeholder-slate-600"
          spellCheck={false}
          aria-label="Prompt original à optimiser"
        />
        <div className="absolute bottom-6 right-6">
            <button
                onClick={onAnalyze}
                disabled={isAnalyzing || value.trim().length === 0}
                className={`
                    flex items-center space-x-2 px-6 py-3 rounded-lg font-bold transition-all duration-300
                    ${isAnalyzing 
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                        : 'bg-axiom-600 hover:bg-axiom-500 text-white shadow-lg hover:shadow-axiom-500/20 active:scale-95'}
                `}
            >
                {isAnalyzing ? (
                    <>
                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        <span>ANALYSE EN COURS...</span>
                    </>
                ) : (
                    <>
                        <Sparkles size={18} />
                        <span>OPTIMISER (AXIOM)</span>
                    </>
                )}
            </button>
        </div>
      </div>
    </div>
  );
};