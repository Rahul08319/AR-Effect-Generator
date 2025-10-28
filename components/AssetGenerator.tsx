
import React, { useState, useCallback } from 'react';
import { generateImageAsset } from '../services/geminiService';
import { Spinner } from './Spinner';
import { PhotoIcon } from './icons/PhotoIcon';

interface AssetGeneratorProps {
  prompt: string;
  style: string;
}

export const AssetGenerator: React.FC<AssetGeneratorProps> = ({ prompt, style }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateImageAsset(prompt, style);
      setImageData(result);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'Image generation failed.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, style]);

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 flex flex-col justify-between space-y-3 transition-all hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-900/50">
      <p className="text-sm text-slate-300 flex-grow font-medium">{prompt}</p>
      
      <div className="aspect-square bg-slate-800 rounded-md flex items-center justify-center overflow-hidden">
        {isLoading && <Spinner />}
        {error && <div className="text-xs text-red-400 p-2 text-center">{error}</div>}
        {imageData && <img src={imageData} alt={prompt} className="w-full h-full object-cover" />}
        {!isLoading && !error && !imageData && <PhotoIcon className="w-10 h-10 text-slate-600" />}
      </div>
      
      {!imageData && (
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full text-xs flex justify-center items-center py-2 px-2 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:cursor-not-allowed text-white font-bold rounded-md transition-colors"
        >
          {isLoading ? (
            <>
              <Spinner className="w-4 h-4 mr-2" />
              Generating...
            </>
          ) : (
            'Generate Image'
          )}
        </button>
      )}
    </div>
  );
};
