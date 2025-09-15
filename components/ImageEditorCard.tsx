import React, { useState, useRef } from 'react';
import { editImage } from '../services/geminiService';
import SparklesIcon from './icons/SparklesIcon';
import UploadIcon from './icons/UploadIcon';

interface ImageEditorCardProps {
  title: string;
  basePrompt: string;
  styleId: string;
}

const fileToGenerativePart = async (file: File): Promise<{data: string, mimeType: string}> => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    data: await base64EncodedDataPromise,
    mimeType: file.type,
  };
};

const ImageEditorCard: React.FC<ImageEditorCardProps> = ({ title, basePrompt, styleId }) => {
  const [prompt, setPrompt] = useState(basePrompt);
  const [image, setImage] = useState<{file: File; preview: string} | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImage({ file, preview: URL.createObjectURL(file) });
      setGeneratedImageUrl(null); // Clear previous generation on new upload
    }
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const imagePart = image ? await fileToGenerativePart(image.file) : undefined;
      const url = await editImage(prompt, styleId, imagePart);
      setGeneratedImageUrl(url);
    } catch (e) {
      console.error(e);
      setError('Failed to generate image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-dark-bg rounded-lg shadow-lg overflow-hidden flex flex-col">
      <div className="aspect-video w-full flex items-center justify-center relative overflow-hidden bg-gray-200 dark:bg-slate-700">
        {isLoading && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            </div>
        )}
        {generatedImageUrl ? (
          <img src={generatedImageUrl} alt="Generated design" className="w-full h-full object-cover" />
        ) : image ? (
          <img src={image.preview} alt="Upload preview" className="w-full h-full object-cover" />
        ) : (
            <div className="text-center text-gray-500 dark:text-gray-400 p-4">
                <UploadIcon className="w-12 h-12 mx-auto mb-2" />
                <p>Upload a reference image or sketch</p>
            </div>
        )}
      </div>
      <div className="p-4 bg-white dark:bg-dark-card border-t border-gray-200 dark:border-dark-border flex-grow flex flex-col">
        <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">{title}</h4>
        <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            className="block w-full text-sm rounded-md shadow-sm bg-white dark:bg-slate-900 border-gray-300 dark:border-dark-border focus:border-primary focus:ring-primary mb-4"
            placeholder="Describe the image you want to create..."
        />
        <div className="mt-auto flex flex-col sm:flex-row gap-2">
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
            <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full sm:w-auto flex-shrink-0 inline-flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-dark-border text-sm font-medium rounded-md shadow-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-slate-700 hover:bg-gray-50 dark:hover:bg-slate-600"
            >
                <UploadIcon className="w-5 h-5 mr-2" />
                {image ? 'Change Image' : 'Upload Image'}
            </button>
            <button
                type="button"
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full flex-grow inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"
            >
                <SparklesIcon className="w-5 h-5 mr-2" />
                {isLoading ? 'Generating...' : 'Generate'}
            </button>
        </div>
        {error && <p className="mt-2 text-xs text-red-500 dark:text-red-400 text-center sm:text-left">{error}</p>}
      </div>
    </div>
  );
};

export default ImageEditorCard;
