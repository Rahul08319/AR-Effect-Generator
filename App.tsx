
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { InputPanel } from './components/InputPanel';
import { OutputPanel } from './components/OutputPanel';
import { generateEffectIdeas } from './services/geminiService';
import type { AREffect } from './types';

function App() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [effect, setEffect] = useState<AREffect | null>(null);
  const [effectStyle, setEffectStyle] = useState<string>('');

  const handleGenerate = useCallback(async (prompt: string, style: string) => {
    if (!prompt.trim()) {
      setError("Please enter an idea for your AR effect.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setEffect(null);
    setEffectStyle('');

    try {
      const result = await generateEffectIdeas(prompt, style);
      setEffect(result);
      setEffectStyle(style);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 font-sans flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          <div className="lg:col-span-4">
            <InputPanel onGenerate={handleGenerate} isLoading={isLoading} />
          </div>
          <div className="lg:col-span-8">
            <OutputPanel effect={effect} style={effectStyle} isLoading={isLoading} error={error} />
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-slate-500 text-sm">
        <p>Powered by Google Gemini. Designed by a world-class senior frontend React engineer.</p>
      </footer>
    </div>
  );
}

export default App;
