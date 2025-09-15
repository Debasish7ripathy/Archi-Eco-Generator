import React from 'react';
import { DesignResult, ImageView, ImageEditView } from '../types';
import GeneratedImageView from './ImageCard';
import ImageEditorCard from './ImageEditorCard';
import { IMAGE_EDITOR_PROMPTS } from '../constants';

interface DesignResultsProps {
  result: DesignResult;
}

const DesignResults: React.FC<DesignResultsProps> = ({ result }) => {
  const { description, imagePrompts, styleId } = result;

  const exteriorViews: ImageView[] = ['front', 'side', 'top'];
  const interiorViews: ImageView[] = ['living', 'kitchen', 'bedroom'];
  const editorViews: ImageEditView[] = ['customExterior', 'customInterior'];

  const toTitleCase = (str: string) => {
    return str.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());
  };

  return (
    <div className="bg-white dark:bg-dark-card shadow-xl rounded-2xl p-6 md:p-10 animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Your Sustainable Design Concept</h2>
      <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-10 border-b dark:border-dark-border pb-8">
        {description}
      </p>

      {/* Pre-defined Views */}
      <section>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Conceptual Visuals</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...exteriorViews, ...interiorViews].map((view) => (
            <GeneratedImageView key={view} title={`${toTitleCase(view)} View`} prompt={imagePrompts[view]} styleId={styleId} />
          ))}
        </div>
      </section>
      
      {/* Image Editor Studio */}
      <section className="mt-16 pt-10 border-t dark:border-dark-border">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Image Generation Studio</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">Use this space to generate new views. Upload your own sketch or a reference image, edit the prompt, and create a unique visualization.</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {editorViews.map((view) => {
              const { title, basePrompt } = IMAGE_EDITOR_PROMPTS[view];
              return <ImageEditorCard key={view} title={title} basePrompt={basePrompt} styleId={styleId} />
            })}
        </div>
      </section>
    </div>
  );
};

export default DesignResults;