import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DesignForm from './components/DesignForm';
import DesignResults from './components/DesignViewer';
import { generateDesignConcept } from './services/geminiService';
import { DesignFormData, DesignResult } from './types';
import { EXAMPLE_DESIGN } from './constants';

const loadingMessages = [
  "Analyzing climate data for optimal orientation...",
  "Integrating sustainable materials into the design...",
  "Calculating passive heating and cooling strategies...",
  "Designing energy-efficient systems...",
  "Finalizing architectural aesthetics...",
  "Generating visual concepts...",
];

const App: React.FC = () => {
  const [formData, setFormData] = useState<DesignFormData>(EXAMPLE_DESIGN);
  const [designResult, setDesignResult] = useState<DesignResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0]);

  useEffect(() => {
    let interval: number;
    if (isLoading) {
      let i = 0;
      interval = window.setInterval(() => {
        i = (i + 1) % loadingMessages.length;
        setLoadingMessage(loadingMessages[i]);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleGenerate = useCallback(async (data: DesignFormData) => {
    setIsLoading(true);
    setError(null);
    setDesignResult(null);
    setLoadingMessage(loadingMessages[0]);
    try {
      const result = await generateDesignConcept(data);
      setDesignResult(result);
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to generate design concept. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleGenerate(formData);
  };

  const handleExample = () => {
    setFormData(EXAMPLE_DESIGN);
    // Automatically scroll to the results section after a delay
    setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    handleGenerate(EXAMPLE_DESIGN);
  };

  return (
    <div className="min-h-screen bg-secondary dark:bg-dark-bg text-gray-800 dark:text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8 pt-24">
        <Hero />

        <div className="mt-16">
          <DesignForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleSubmit}
            onExample={handleExample}
            isLoading={isLoading}
          />
        </div>

        <section id="results-section" className="mt-16 min-h-[20rem]">
            {error && (
              <div className="mt-8 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative dark:bg-red-900 dark:text-red-300 dark:border-red-700 animate-fade-in" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
              </div>
            )}
            
            {isLoading && (
                <div className="mt-8 text-center animate-fade-in">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                  <p className="mt-4 text-lg font-medium text-gray-700 dark:text-gray-300">{loadingMessage}</p>
                </div>
            )}

            {designResult && !isLoading && (
              <DesignResults result={designResult} />
            )}
        </section>
      </main>
      <footer className="text-center py-6 text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-dark-border mt-16">
        <p>Powered by the Gemini API</p>
      </footer>
    </div>
  );
};

export default App;