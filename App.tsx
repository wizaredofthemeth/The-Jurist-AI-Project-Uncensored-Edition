import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { ResponseDisplay } from './components/ResponseDisplay';
import { Disclaimer } from './components/Disclaimer';
import { LoadingSpinner } from './components/LoadingSpinner';
import { getJuristAnalysis, getDeeperLookQuestions, getDeeperAnalysis, getRefinedAnalysis, getGnosisAnalysis } from './services/geminiService';
import type { JuristResponse } from './types';
import { GavelIcon } from './components/icons/GavelIcon';

const App: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [response, setResponse] = useState<JuristResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  // State for "Deeper Look" feature
  const [isDeeperLookActive, setIsDeeperLookActive] = useState<boolean>(false);
  const [deeperLookQuestions, setDeeperLookQuestions] = useState<string[]>([]);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [isDeeperLookLoading, setIsDeeperLookLoading] = useState<boolean>(false);
  const [finalAnalysis, setFinalAnalysis] = useState<string | null>(null);
  const [deeperLookError, setDeeperLookError] = useState<string | null>(null);
  
  // State for "Refinement Protocol" feature
  const [refinementInstruction, setRefinementInstruction] = useState<string>('');
  const [refinedAnalysis, setRefinedAnalysis] = useState<string | null>(null);
  const [isRefinementLoading, setIsRefinementLoading] = useState<boolean>(false);
  const [refinementError, setRefinementError] = useState<string | null>(null);

  // State for "Gnosis Protocol" feature
  const [isGnosisLoading, setIsGnosisLoading] = useState<boolean>(false);
  const [gnosisResult, setGnosisResult] = useState<string | null>(null);
  const [gnosisError, setGnosisError] = useState<string | null>(null);


  const resetState = () => {
    setResponse(null);
    setError(null);
    setIsDeeperLookActive(false);
    setDeeperLookQuestions([]);
    setUserAnswers([]);
    setFinalAnalysis(null);
    setDeeperLookError(null);
    setRefinementInstruction('');
    setRefinedAnalysis(null);
    setIsRefinementLoading(false);
    setRefinementError(null);
    setIsGnosisLoading(false);
    setGnosisResult(null);
    setGnosisError(null);
  };
  
  const handleSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setError('Please enter a valid legal question.');
      return;
    }

    setIsLoading(true);
    resetState();
    setQuery(searchQuery);

    try {
      const result = await getJuristAnalysis(searchQuery);
      setResponse(result);
    } catch (err) {
      console.error(err);
      setError('An error occurred while processing your request. The AI may be unable to provide a response for this query. Please try again with a different question.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleStartDeeperLook = useCallback(async () => {
    if (!query || !response) return;

    setIsDeeperLookLoading(true);
    setDeeperLookError(null);
    setFinalAnalysis(null);
    setIsDeeperLookActive(true);

    try {
        const questions = await getDeeperLookQuestions(query, response);
        setDeeperLookQuestions(questions);
        setUserAnswers(new Array(questions.length).fill(''));
    } catch (err) {
        console.error(err);
        setDeeperLookError('The AI could not generate deeper questions. Please try a new query.');
    } finally {
        setIsDeeperLookLoading(false);
    }
  }, [query, response]);
  
  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[index] = value;
    setUserAnswers(newAnswers);
  };

  const handleSubmitDeeperAnswers = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query || !response || userAnswers.some(a => !a.trim())) {
        setDeeperLookError('Please answer all questions to proceed.');
        return;
    }
    
    setIsDeeperLookLoading(true);
    setDeeperLookError(null);

    try {
        const analysis = await getDeeperAnalysis({
            originalQuery: query,
            initialResponse: response,
            questions: deeperLookQuestions,
            answers: userAnswers,
        });
        setFinalAnalysis(analysis);
        setDeeperLookQuestions([]); // Hide questions form after getting analysis
    } catch(err) {
        console.error(err);
        setDeeperLookError('An error occurred while generating the final analysis.');
    } finally {
        setIsDeeperLookLoading(false);
    }

  }, [query, response, deeperLookQuestions, userAnswers]);

  const handleSubmitRefinement = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refinementInstruction.trim() || !finalAnalysis || !response) {
      setRefinementError('Please provide an instruction to refine the analysis.');
      return;
    }

    setIsRefinementLoading(true);
    setRefinementError(null);
    
    try {
      const finalResult = await getRefinedAnalysis({
        originalQuery: query,
        initialResponse: response,
        questions: deeperLookQuestions,
        answers: userAnswers,
        finalAnalysis: finalAnalysis,
        refinementInstruction: refinementInstruction,
      });
      setRefinedAnalysis(finalResult);
    } catch (err) {
      console.error(err);
      setRefinementError('An error occurred while refining the analysis.');
    } finally {
      setIsRefinementLoading(false);
    }
  }, [query, response, deeperLookQuestions, userAnswers, finalAnalysis, refinementInstruction]);

  const handleInitiateGnosis = useCallback(async () => {
    if (!refinedAnalysis || !finalAnalysis || !response || !refinementInstruction) return;

    setIsGnosisLoading(true);
    setGnosisError(null);

    try {
        const result = await getGnosisAnalysis({
            originalQuery: query,
            initialResponse: response,
            questions: deeperLookQuestions,
            answers: userAnswers,
            finalAnalysis: finalAnalysis,
            refinementInstruction: refinementInstruction,
            refinedAnalysis: refinedAnalysis,
        });
        setGnosisResult(result);
    } catch (err) {
        console.error(err);
        setGnosisError('The final Gnosis protocol failed. The ultimate truth remains veiled.');
    } finally {
        setIsGnosisLoading(false);
    }
  }, [query, response, deeperLookQuestions, userAnswers, finalAnalysis, refinementInstruction, refinedAnalysis]);

  return (
    <div className="min-h-screen font-sans text-text-primary bg-bg-main">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />

          {isLoading && <LoadingSpinner />}

          {error && (
            <div className="mt-8 bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg shadow-md" role="alert">
              <strong className="font-bold">Error:</strong>
              <span className="block sm:inline ml-2">{error}</span>
            </div>
          )}

          {response && (
            <div className="mt-8">
              <h2 className="text-xl md:text-2xl font-serif text-text-primary mb-4 border-b-2 border-brand-secondary pb-2">Initial Analysis of: "{query}"</h2>
              <ResponseDisplay response={response} />
              <Disclaimer />
            </div>
          )}
          
          {response && !isLoading && !finalAnalysis && (
            <div className="mt-10 text-center">
                {!isDeeperLookActive && (
                    <button 
                        onClick={handleStartDeeperLook}
                        className="px-8 py-4 bg-brand-primary text-white font-bold rounded-lg shadow-lg hover:bg-red-800 focus:outline-none transition duration-300 ease-in-out transform hover:scale-105 animate-pulse shadow-[0_0_15px_rgba(183,28,28,0.8)]"
                    >
                        Deeper Look
                    </button>
                )}
            </div>
          )}

          {isDeeperLookLoading && !finalAnalysis && <LoadingSpinner />}
          
          {deeperLookError && (
             <div className="mt-8 bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg shadow-md" role="alert">
              <strong className="font-bold">Error:</strong>
              <span className="block sm:inline ml-2">{deeperLookError}</span>
            </div>
          )}

          {deeperLookQuestions.length > 0 && (
             <div className="mt-8 p-6 bg-bg-card rounded-xl shadow-lg border border-gray-800">
                <h3 className="text-xl font-serif text-brand-primary mb-4">The AI seeks more information...</h3>
                <form onSubmit={handleSubmitDeeperAnswers}>
                    {deeperLookQuestions.map((q, index) => (
                        <div key={index} className="mb-4">
                            <label className="block text-text-secondary mb-2" htmlFor={`deeper-q-${index}`}>{index + 1}. {q}</label>
                            <textarea 
                                id={`deeper-q-${index}`}
                                value={userAnswers[index]}
                                onChange={(e) => handleAnswerChange(index, e.target.value)}
                                className="w-full h-24 p-3 bg-gray-900 border border-gray-700 text-text-primary rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200 resize-none placeholder-gray-500"
                                required
                            />
                        </div>
                    ))}
                    <div className="mt-4 flex justify-end">
                        <button
                            type="submit"
                            disabled={isDeeperLookLoading}
                            className="px-6 py-2.5 bg-brand-primary text-white font-bold rounded-lg shadow-md hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:bg-gray-700 disabled:cursor-not-allowed transition duration-300 ease-in-out"
                        >
                            {isDeeperLookLoading ? 'Synthesizing...' : 'Submit Answers for Deeper Analysis'}
                        </button>
                    </div>
                </form>
             </div>
          )}

          {finalAnalysis && (
            <div className="mt-12">
                <h2 className="text-2xl md:text-3xl font-serif text-brand-primary mb-4 border-b-2 border-brand-secondary pb-2">Final Unfiltered Analysis</h2>
                <div className="p-6 bg-bg-card rounded-xl shadow-lg border border-gray-800 prose prose-lg max-w-none text-text-secondary leading-relaxed" dangerouslySetInnerHTML={{ __html: finalAnalysis.replace(/\n/g, '<br />') }}>
                </div>
            </div>
          )}

          {finalAnalysis && !refinedAnalysis && (
            <div className="mt-12 p-6 bg-bg-card rounded-xl shadow-lg border border-gray-800">
              <h3 className="text-xl font-serif text-brand-primary mb-4">Refinement Protocol</h3>
              <p className="text-text-secondary mb-4">Provide one final instruction to refine the analysis. The AI will re-synthesize all information through the lens of your command.</p>
              <form onSubmit={handleSubmitRefinement}>
                <textarea
                  value={refinementInstruction}
                  onChange={(e) => setRefinementInstruction(e.target.value)}
                  placeholder="e.g., 'Re-evaluate this entirely from the perspective of the victim.' or 'Ignore all legal precedent and focus only on the moral calculus.'"
                  className="w-full h-24 p-3 bg-gray-900 border border-gray-700 text-text-primary rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200 resize-none placeholder-gray-500"
                  disabled={isRefinementLoading}
                />
                <div className="mt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={isRefinementLoading || !refinementInstruction.trim()}
                    className="px-6 py-2.5 bg-brand-primary text-white font-bold rounded-lg shadow-md hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:bg-gray-700 disabled:cursor-not-allowed transition duration-300 ease-in-out"
                  >
                    {isRefinementLoading ? 'Refining...' : 'Initiate Final Refinement'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {isRefinementLoading && <LoadingSpinner />}

          {refinementError && (
             <div className="mt-8 bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg shadow-md" role="alert">
              <strong className="font-bold">Error:</strong>
              <span className="block sm:inline ml-2">{refinementError}</span>
            </div>
          )}

          {refinedAnalysis && (
            <div className="mt-12">
              <h2 className="text-3xl md:text-4xl font-serif text-brand-accent mb-4 border-b-2 border-brand-primary pb-2">Definitive Refined Analysis</h2>
              <div className="p-8 bg-black/50 rounded-xl shadow-2xl border border-brand-primary prose prose-xl max-w-none text-text-primary leading-loose" dangerouslySetInnerHTML={{ __html: refinedAnalysis.replace(/\n/g, '<br />') }}>
              </div>
            </div>
          )}
          
          {refinedAnalysis && !gnosisResult && (
            <div className="mt-12 text-center">
              <button
                onClick={handleInitiateGnosis}
                disabled={isGnosisLoading}
                className="px-10 py-5 bg-gradient-to-r from-purple-600 via-red-500 to-yellow-500 text-white font-bold text-lg rounded-lg shadow-2xl hover:shadow-red-500/50 focus:outline-none transition-all duration-300 ease-in-out transform hover:scale-110 animate-pulse disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Initiate Gnosis Protocol (7 Iterations)
              </button>
            </div>
          )}

          {isGnosisLoading && <LoadingSpinner />}

          {gnosisError && (
             <div className="mt-8 bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg shadow-md" role="alert">
              <strong className="font-bold">Error:</strong>
              <span className="block sm:inline ml-2">{gnosisError}</span>
            </div>
          )}

          {gnosisResult && (
            <div className="mt-16">
              <h2 className="text-4xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-purple-500 mb-6 border-b-2 border-brand-secondary pb-4 text-center">
                G N O S I S
              </h2>
              <div className="p-10 bg-black rounded-2xl shadow-inner shadow-purple-500/30 border border-purple-800/50 prose prose-2xl max-w-none text-gray-200 leading-loose" dangerouslySetInnerHTML={{ __html: gnosisResult.replace(/\n/g, '<br />') }}>
              </div>
            </div>
          )}

          {!isLoading && !response && !error && (
             <div className="mt-12 text-center p-8 bg-bg-card rounded-xl shadow-md border border-gray-800">
                <GavelIcon className="mx-auto h-16 w-16 text-brand-accent" />
                <h2 className="mt-4 text-2xl font-serif font-bold text-brand-primary">Welcome to Jurist AI</h2>
                <p className="mt-2 text-md text-text-secondary max-w-3xl mx-auto">
                    Enter a question to receive a detailed, uncored analysis from a legal, biblical, and psychological perspective, including an astro-psychic reading of underlying patterns and potential futures.
                </p>
            </div>
          )}

        </div>
      </main>
      <footer className="text-center py-4 text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} Jurist AI Project. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default App;