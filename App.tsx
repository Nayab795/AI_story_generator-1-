import React, { useState } from 'react';
import { 
  Wand2, 
  BookOpen, 
  User, 
  MapPin, 
  Clock, 
  Copy, 
  Download, 
  RotateCcw, 
  ChevronRight, 
  AlertCircle,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { generateStory } from './services/geminiService';
import { Genre, StoryConfig, AppState, StoryLength } from './types';

const GENRES: Genre[] = ['Fantasy', 'Sci-Fi', 'Mystery', 'Romance', 'Horror', 'Adventure'];
const LENGTHS: StoryLength[] = ['Short', 'Medium', 'Long'];

const App: React.FC = () => {
  const [config, setConfig] = useState<StoryConfig>({
    genre: 'Fantasy',
    characterName: '',
    theme: '',
    length: 'Medium',
  });

  const [state, setState] = useState<AppState>({
    loading: false,
    result: null,
    error: null,
  });

  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!config.characterName.trim() || !config.theme.trim()) {
      setState(prev => ({ ...prev, error: "Please fill in all fields to start the adventure!" }));
      return;
    }

    setState({ loading: true, result: null, error: null });
    try {
      const result = await generateStory(config);
      setState({ loading: false, result, error: null });
    } catch (err: any) {
      setState({ loading: false, result: null, error: err.message });
    }
  };

  const handleCopy = () => {
    if (!state.result) return;
    const text = `${state.result.title}\n\n${state.result.content}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!state.result) return;
    const text = `${state.result.title}\n\n${state.result.content}`;
    const element = document.createElement("a");
    const file = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${state.result.title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const reset = () => {
    setState({ loading: false, result: null, error: null });
    setConfig({
      genre: 'Fantasy',
      characterName: '',
      theme: '',
      length: 'Medium',
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8 text-white drop-shadow-md">
        <div className="inline-flex items-center justify-center p-3 bg-white/20 rounded-full mb-4 backdrop-blur-md">
          <BookOpen className="w-8 h-8" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black mb-2 tracking-tight">Lore Weaver</h1>
        <p className="text-indigo-100 font-medium opacity-90">Your personal AI-powered storyteller</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {!state.result && !state.loading ? (
          <div className="glass-card rounded-3xl p-6 md:p-10 animate-in fade-in zoom-in duration-500">
            <div className="space-y-8">
              {/* Genre Selection */}
              <div>
                <label className="block text-sm font-bold text-slate-700 uppercase tracking-widest mb-4 flex items-center">
                  <Wand2 className="w-4 h-4 mr-2 text-indigo-500" />
                  Select Genre
                </label>
                <div className="flex flex-wrap gap-3">
                  {GENRES.map(g => (
                    <button
                      key={g}
                      onClick={() => setConfig({ ...config, genre: g })}
                      className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
                        config.genre === g 
                        ? 'bg-indigo-600 text-white border-indigo-600 genre-tag-active scale-105' 
                        : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-300 hover:text-indigo-500'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Character and Theme */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-widest flex items-center">
                    <User className="w-4 h-4 mr-2 text-indigo-500" />
                    Protagonist Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Elara of the Mist"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                    value={config.characterName}
                    onChange={(e) => setConfig({ ...config, characterName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-widest flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-indigo-500" />
                    Story Length
                  </label>
                  <div className="flex bg-slate-100 p-1 rounded-xl">
                    {LENGTHS.map(l => (
                      <button
                        key={l}
                        onClick={() => setConfig({ ...config, length: l })}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                          config.length === l ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-widest flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-indigo-500" />
                  Setting & Theme
                </label>
                <textarea
                  placeholder="Describe the world, the conflict, or the mood..."
                  className="w-full h-32 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all resize-none"
                  value={config.theme}
                  onChange={(e) => setConfig({ ...config, theme: e.target.value })}
                />
              </div>

              {state.error && (
                <div className="flex items-center p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
                  <AlertCircle className="w-5 h-5 mr-3 shrink-0" />
                  {state.error}
                </div>
              )}

              <button
                onClick={handleGenerate}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-5 rounded-2xl shadow-xl shadow-indigo-200 flex items-center justify-center space-x-3 transition-all transform hover:scale-[1.01] active:scale-95 group"
              >
                <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                <span className="text-lg">Weave the Tale</span>
              </button>
            </div>
          </div>
        ) : state.loading ? (
          <div className="glass-card rounded-3xl p-12 text-center animate-pulse">
            <div className="max-w-md mx-auto space-y-8">
              <div className="relative inline-block">
                <div className="w-20 h-20 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                <BookOpen className="w-8 h-8 text-indigo-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-slate-800">Inking the pages...</h3>
                <p className="text-slate-500 italic">"The universe is made of stories, not of atoms."</p>
              </div>
              <div className="space-y-2">
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-1/2 animate-[shimmer_1.5s_infinite]"></div>
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  <span>Imagination</span>
                  <span>Manifesting</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-in slide-in-from-bottom-8 fade-in duration-1000">
            {/* Story View */}
            <div className="glass-card rounded-3xl p-8 md:p-12 shadow-2xl relative">
              <div className="absolute top-6 right-6 flex space-x-2">
                <button
                  onClick={handleCopy}
                  className="p-2 bg-slate-100 hover:bg-indigo-100 text-slate-600 hover:text-indigo-600 rounded-lg transition-all"
                  title="Copy to Clipboard"
                >
                  {copied ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                </button>
                <button
                  onClick={handleDownload}
                  className="p-2 bg-slate-100 hover:bg-indigo-100 text-slate-600 hover:text-indigo-600 rounded-lg transition-all"
                  title="Download .txt"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>

              <div className="max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 border-b border-slate-100 pb-4 text-center">
                  {state.result?.title}
                </h2>
                <div className="story-text text-lg md:text-xl text-slate-700 leading-relaxed whitespace-pre-wrap first-letter:text-5xl first-letter:font-black first-letter:mr-3 first-letter:float-left first-letter:text-indigo-600">
                  {state.result?.content}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button
                onClick={reset}
                className="px-8 py-4 bg-white/20 hover:bg-white/30 text-white font-bold rounded-2xl backdrop-blur-md border border-white/30 flex items-center justify-center space-x-2 transition-all shadow-lg"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Start New Story</span>
              </button>
              <button
                onClick={handleGenerate}
                className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl flex items-center justify-center space-x-2 transition-all shadow-xl"
              >
                <Sparkles className="w-5 h-5" />
                <span>Refine Story</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <footer className="mt-12 text-center text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
        Powered by Gemini 3.0 Pro &bull; Lore Weaver &copy; 2025
      </footer>
    </div>
  );
};
<q></q>
export default App;
