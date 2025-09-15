import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';
import SparklesIcon from './icons/SparklesIcon';

interface GeneratedImageViewProps {
  title: string;
  prompt: string;
  styleId: string;
}

const GeneratedImageView: React.FC<GeneratedImageViewProps> = ({ title, prompt, styleId }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const url = await generateImage(prompt, styleId);
      setImageUrl(url);
    } catch (e) {
      console.error(e);
      setError('Failed to generate image.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 dark:bg-dark-bg rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform duration-300 hover:scale-105 group">
      <div className="aspect-video w-full flex items-center justify-center relative overflow-hidden">
        {isLoading && (
          <div className="w-full h-full bg-gray-300 dark:bg-slate-700 animate-pulse flex items-center justify-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        )}
        {!isLoading && imageUrl && (
          <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
        )}
        {!isLoading && !imageUrl && (
          <div className="w-full h-full bg-gray-200 dark:bg-slate-700 flex flex-col items-center justify-center p-4 text-center">
            <button
              onClick={handleGenerate}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary group-hover:bg-primary-hover transition-colors"
            >
              <SparklesIcon className="w-5 h-5 mr-2" />
              Generate View
            </button>
            {error && <p className="mt-2 text-xs text-red-500 dark:text-red-400">{error}</p>}
          </div>
        )}
      </div>
      <div className="p-4 bg-white dark:bg-dark-card border-t border-gray-200 dark:border-dark-border">
        <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{title}</h4>
      </div>
    </div>
  );
};

export default GeneratedImageView;
