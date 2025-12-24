import React, { useState } from 'react';
import { PromptEditor } from './components/PromptEditor';
import { AnalysisView } from './components/AnalysisView';
import { analyzePrompt } from './services/geminiService';
import { AppState, AnalysisResult } from './types';
import { Cpu, Github, Info, XCircle } from 'lucide-react';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showInfo, setShowInfo] = useState(false);

  const handleAnalyze = async () => {
    if (!prompt.trim()) return;

    setAppState(AppState.ANALYZING);
    setError(null);

    try {
      const data = await analyzePrompt(prompt);
      setResult(data);
      setAppState(AppState.COMPLETE);
    } catch (err: any) {
      console.error(err);
      setError("Erreur lors de l'analyse. Vérifiez votre clé API ou réessayez. " + err.message);
      setAppState(AppState.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-axiom-500/30 selection:text-axiom-100 flex flex-col">
      
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-tr from-axiom-600 to-axiom-400 rounded-lg flex items-center justify-center shadow-lg shadow-axiom-500/20">
              <Cpu className="text-white" size={20} />
            </div>
            <div>
                <h1 className="font-bold text-lg tracking-tight text-white">AXIOM <span className="text-axiom-400 font-light">ARCHITECT</span></h1>
            </div>
          </div>
          <div className="flex items-center space-x-4">
             <button 
                onClick={() => setShowInfo(!showInfo)}
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Informations sur la méthodologie Axiom"
                aria-expanded={showInfo}
            >
                <Info size={20} />
             </button>
             <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Voir le code source sur GitHub"
             >
                <Github size={20} />
             </a>
          </div>
        </div>
      </header>

      {/* Info Modal/Panel */}
      {showInfo && (
          <div className="bg-slate-900 border-b border-slate-800 p-6 animate-in slide-in-from-top-4">
              <div className="max-w-3xl mx-auto text-sm text-slate-400 space-y-2">
                <h3 className="text-white font-bold mb-2">Méthodologie Axiom</h3>
                <p>Cet outil applique rigoureusement les 10 règles d'or du Prompt Engineering :</p>
                <ul className="grid grid-cols-2 gap-2 list-disc pl-5">
                    <li>Clarté Absolue</li>
                    <li>Contexte Avant Tout</li>
                    <li>Donner des Exemples</li>
                    <li>Structurer la Demande</li>
                    <li>Définir le Format Final</li>
                    <li>Imposer Ton & Personnalité</li>
                    <li>Fixer les Limites</li>
                    <li>Objectif Final</li>
                    <li>Contraintes Fortes</li>
                    <li>Auto-évaluation</li>
                </ul>
                <div className="mt-4 pt-4 border-t border-slate-800">
                  <p className="text-amber-400 font-medium">Important : Les analyses ne sont pas stockées dans une base de données. Chaque session est indépendante.</p>
                </div>
              </div>
          </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row gap-6 overflow-hidden">
        
        {/* Left Column: Input */}
        <div className={`flex-1 transition-all duration-500 ease-in-out ${appState === AppState.COMPLETE ? 'lg:flex-[0.4]' : 'lg:flex-1'}`}>
            <div className="h-full flex flex-col space-y-4">
                <div className="flex-none">
                    <h2 className="text-xl font-light text-slate-100 mb-1">Espace de Conception</h2>
                    <p className="text-sm text-slate-500">Entrez votre prompt brut. L'IA appliquera la matrice Axiom.</p>
                </div>
                <div className="flex-1 min-h-[400px]">
                    <PromptEditor 
                        value={prompt} 
                        onChange={setPrompt} 
                        onAnalyze={handleAnalyze}
                        isAnalyzing={appState === AppState.ANALYZING}
                    />
                </div>
                 {error && (
                    <div
                        className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg flex items-center gap-3 animate-pulse"
                        role="alert"
                        aria-live="assertive"
                    >
                        <XCircle size={20} aria-hidden="true" />
                        <span>{error}</span>
                    </div>
                )}
            </div>
        </div>

        {/* Right Column: Output */}
        {appState === AppState.COMPLETE && result && (
             <div className="flex-1 lg:flex-[0.6] animate-in slide-in-from-right-8 fade-in duration-500">
                <div className="h-full flex flex-col space-y-4">
                    <div className="flex-none">
                        <h2 className="text-xl font-light text-slate-100 mb-1">Rapport d'Optimisation</h2>
                        <p className="text-sm text-slate-500">Score de puissance et version réécrite.</p>
                    </div>
                    <div className="flex-1 min-h-0"> {/* min-h-0 critical for nested scroll */}
                         <AnalysisView result={result} />
                    </div>
                </div>
             </div>
        )}

        {/* Empty State / Welcome */}
        {appState === AppState.IDLE && (
            <div className="hidden lg:flex flex-1 items-center justify-center border-2 border-dashed border-slate-800 rounded-xl bg-slate-900/30">
                <div className="text-center space-y-4 max-w-md p-6">
                    <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Cpu className="text-slate-600" size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-200">Prêt à optimiser ?</h3>
                    <p className="text-slate-400 leading-relaxed">
                        Le système Axiom va analyser la clarté, le contexte et la structure de votre demande pour générer un prompt de niveau ingénieur expert.
                    </p>
                </div>
            </div>
        )}

      </main>
    </div>
  );
};

export default App;