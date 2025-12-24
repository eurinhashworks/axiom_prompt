import React, { useState } from 'react';
import { AnalysisResult, CriterionScore } from '../types';
import { ScoreGauge } from './ScoreGauge';
import { CheckCircle2, Copy, AlertTriangle, ArrowRight, BookOpen, Layers, Zap } from 'lucide-react';

interface AnalysisViewProps {
  result: AnalysisResult;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ result }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.improvedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highScores = result.criteria.filter(c => c.score >= 80);
  const lowScores = result.criteria.filter(c => c.score < 80).sort((a, b) => a.score - b.score);

  return (
    <div className="flex flex-col h-full space-y-6 overflow-y-auto pr-2 custom-scrollbar">
      
      {/* Top Section: Score & Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Gauge */}
        <div
            className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center shadow-lg"
            role="img"
            aria-label={`Score Axiom: ${result.overallScore} sur 100`}
        >
            <ScoreGauge score={result.overallScore} />
        </div>

        {/* Summary */}
        <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg flex flex-col justify-center">
            <h3 className="text-axiom-400 font-mono text-sm mb-2 font-bold uppercase tracking-wider flex items-center gap-2">
                <BookOpen size={16}/> Rapport Axiom
            </h3>
            <p className="text-slate-300 text-lg font-light leading-relaxed">
                {result.summary}
            </p>
        </div>
      </div>

      {/* Improved Prompt Section */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-axiom-900/50 rounded-xl overflow-hidden shadow-2xl relative">
        <div className="bg-slate-950/50 backdrop-blur-sm border-b border-white/5 px-4 py-3 flex justify-between items-center">
             <div className="flex items-center space-x-2 text-axiom-400">
                <Zap size={18} className="fill-axiom-400/20" />
                <span className="font-mono text-sm font-bold tracking-wide">PROMPT_OPTIMISÉ</span>
            </div>
            <button 
                onClick={handleCopy}
                className="text-xs flex items-center space-x-1 text-slate-400 hover:text-white transition-colors uppercase font-mono bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-md"
                aria-live="polite"
            >
                {copied ? <CheckCircle2 size={14} className="text-green-400" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copied ? 'Copié' : 'Copier'}</span>
            </button>
        </div>
        <div className="p-6 relative">
            <pre className="font-mono text-sm text-axiom-100 whitespace-pre-wrap leading-relaxed">
                {result.improvedPrompt}
            </pre>
            <div className="absolute top-0 left-0 w-1 h-full bg-axiom-500/50"></div>
        </div>
      </div>

      {/* Detailed Analysis Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Improvements Made */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h4 className="flex items-center gap-2 text-emerald-400 font-bold mb-4">
                <CheckCircle2 size={20} />
                <span>Points Forts & Validés</span>
            </h4>
            <div className="space-y-3">
                {highScores.length > 0 ? (
                    highScores.map((c, i) => (
                        <div key={i} className="flex justify-between items-center bg-slate-950/50 p-3 rounded border border-emerald-900/30">
                            <span className="text-slate-300 text-sm">{c.name}</span>
                            <span className="text-emerald-500 font-mono text-xs bg-emerald-950 px-2 py-0.5 rounded">{c.score}/100</span>
                        </div>
                    ))
                ) : (
                    <p className="text-slate-500 text-sm italic">Aucun point fort majeur détecté dans le prompt original.</p>
                )}
            </div>
        </div>

        {/* Critical Fixes */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h4 className="flex items-center gap-2 text-amber-400 font-bold mb-4">
                <AlertTriangle size={20} />
                <span>Optimisations Axiom</span>
            </h4>
            <div className="space-y-4">
                 {lowScores.slice(0, 4).map((c, i) => (
                    <div key={i} className="group">
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-slate-200 text-sm font-medium">{c.name}</span>
                            <span className="text-amber-500 font-mono text-xs">{c.score}/100</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full mb-2">
                            <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${c.score}%` }}></div>
                        </div>
                        <p className="text-xs text-slate-400 leading-normal">{c.feedback}</p>
                    </div>
                 ))}
            </div>
        </div>
      </div>
      
      {/* Explanation Footer */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 flex items-start gap-4">
         <Layers className="text-slate-500 mt-1 flex-shrink-0" size={20}/>
         <div>
            <h5 className="text-slate-300 font-bold text-sm mb-1">Logique de Reconstruction</h5>
            <p className="text-slate-400 text-sm leading-relaxed">{result.explanation}</p>
         </div>
      </div>

    </div>
  );
};