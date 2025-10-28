
import React from 'react';
import type { AREffect } from '../types';
import { Spinner } from './Spinner';
import { AssetGenerator } from './AssetGenerator';
import { MagicWandIcon } from './icons/MagicWandIcon';

interface OutputPanelProps {
  effect: AREffect | null;
  style: string;
  isLoading: boolean;
  error: string | null;
}

export const OutputPanel: React.FC<OutputPanelProps> = ({ effect, style, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-slate-400">
          <Spinner className="w-12 h-12 mb-4" />
          <p className="text-lg">Generating your AR masterpiece...</p>
          <p className="text-sm">This may take a moment.</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg">
            <p className="font-semibold">An Error Occurred</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </div>
      );
    }

    if (effect) {
      return (
        <div className="space-y-8 animate-fade-in">
          <div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text mb-2">
              {effect.title}
            </h2>
            <p className="text-slate-300">{effect.description}</p>
          </div>
          
          <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
            <h3 className="font-semibold text-lg text-white mb-2">User Interaction</h3>
            <p className="text-slate-400">{effect.userInteraction}</p>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg text-white mb-4">2. Generate Required Assets</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {effect.assetList.map((assetPrompt, index) => (
                <AssetGenerator key={index} prompt={assetPrompt} style={style} />
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500 text-center">
        <MagicWandIcon className="w-16 h-16 mb-4"/>
        <h3 className="text-2xl font-semibold text-slate-300">Your AR Effect Blueprint</h3>
        <p className="mt-2 max-w-md">Describe your idea in the panel to the left, and watch Gemini craft a detailed plan for your next viral AR effect.</p>
      </div>
    );
  };

  return (
    <div className="bg-slate-800/50 rounded-lg p-6 md:p-8 border border-slate-700 min-h-[600px] lg:min-h-full">
      {renderContent()}
    </div>
  );
};
