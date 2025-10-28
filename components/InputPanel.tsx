import React, { useState } from 'react';
import { Spinner } from './Spinner';

interface InputPanelProps {
  onGenerate: (prompt: string, style: string) => void;
  isLoading: boolean;
}

const styles = ["Cyberpunk", "Fantasy", "Cartoon", "Vintage", "Minimalist", "Cosmic", "Steampunk", "Art Deco", "Abstract"];

export const InputPanel: React.FC<InputPanelProps> = ({ onGenerate, isLoading }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [style, setStyle] = useState<string>(styles[0]);

  // Fix: Corrected typo from FormEvert to FormEvent.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(prompt, style);
  };

  return (
    <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700 h-full flex flex-col space-y-6 sticky top-24">
      <h2 className="text-xl font-semibold text-white">1. Describe Your Vision</h2>
      <form onSubmit={handleSubmit} className="flex flex-col flex-grow space-y-4">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">
            Effect Idea
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., a floating crown made of crystals"
            className="w-full h-32 p-3 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors placeholder-slate-500"
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="style" className="block text-sm font-medium text-slate-300 mb-2">
            Visual Style
          </label>
          <select
            id="style"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="w-full p-3 bg-slate-900 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
            disabled={isLoading}
          >
            {styles.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="flex-grow"></div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center items-center py-3 px-4 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold rounded-md transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500"
        >
          {isLoading ? (
            <>
              <Spinner />
              Generating...
            </>
          ) : (
            'Generate Effect Plan'
          )}
        </button>
      </form>
    </div>
  );
};
