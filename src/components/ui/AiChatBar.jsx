import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMagic, FaArrowRight, FaSpinner, FaRobot } from 'react-icons/fa';

export const AiChatBar = ({ placeholder = "What do you want to learn today?" }) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError('');
    setResponse('');

    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": window.location.origin,
          "X-Title": "Genius Online Classes"
        },
        body: JSON.stringify({
          model: "nvidia/nemotron-3-nano-30b-a3b:free",
          messages: [
            { role: "system", content: "You are a helpful academic assistant for Genius Online Classes, a premier coaching institute for JEE, NEET, and Foundation courses. Answer students' questions about courses, exams, study tips, and admissions. Keep answers concise, friendly, and helpful. Use emojis sparingly." },
            { role: "user", content: query }
          ],
          max_tokens: 500
        })
      });

      const data = await res.json();
      
      if (data.error) {
        setError(data.error.message || "API returned an error. Please try again.");
      } else if (data.choices && data.choices.length > 0 && data.choices[0].message) {
        setResponse(data.choices[0].message.content);
      } else {
        setError("Unexpected response format. Please try again.");
      }
    } catch (err) {
      setError("Failed to connect to the AI service. Please check your network.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="w-full max-w-3xl mx-auto mt-10 relative z-20"
    >
      <form 
        onSubmit={handleSubmit}
        className={`relative flex items-center w-full bg-white dark:bg-card rounded-full transition-all duration-300 ease-out shadow-lg ${
          isFocused ? 'ring-4 ring-google-blue/30 shadow-google-blue/20' : 'ring-1 ring-border shadow-soft'
        }`}
      >
        {/* Magic Icon */}
        <div className="pl-4 sm:pl-6 pr-2 sm:pr-3 text-google-blue animate-pulse flex-shrink-0">
          <FaMagic size={18} className="sm:w-5 sm:h-5" />
        </div>

        {/* Input */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="w-full py-4 sm:py-5 lg:py-6 bg-transparent outline-none text-text-primary text-base sm:text-lg lg:text-xl placeholder:text-text-secondary placeholder:font-light"
        />

        {/* Submit Button */}
        <div className="pr-2 sm:pr-3 pl-1 sm:pl-2">
          <button 
            type="submit"
            disabled={!query.trim() || isLoading}
            className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-google-blue text-white disabled:bg-border disabled:text-text-secondary transition-all hover:scale-105 active:scale-95"
          >
            {isLoading ? <FaSpinner className="animate-spin" size={16} /> : <FaArrowRight size={16} />}
          </button>
        </div>
      </form>
      
      {/* Response Box */}
      {(response || error || isLoading) && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 sm:p-5 rounded-2xl bg-white dark:bg-card border border-border shadow-lg text-left"
        >
          {isLoading && !response && (
            <div className="flex items-center gap-3 text-text-secondary">
              <FaSpinner className="animate-spin text-google-blue" size={18} />
              <span className="animate-pulse text-sm sm:text-base">Thinking...</span>
            </div>
          )}
          
          {error && (
            <div className="text-google-red font-medium text-sm sm:text-base">{error}</div>
          )}
          
          {response && (
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-8 h-8 rounded-full bg-google-blue/10 text-google-blue flex items-center justify-center flex-shrink-0 mt-0.5">
                <FaRobot size={14} className="sm:w-4 sm:h-4" />
              </div>
              <div className="text-text-primary text-sm sm:text-base leading-relaxed whitespace-pre-wrap flex-grow">
                {response}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Suggestions - Horizontally scrollable on mobile */}
      <div className="flex items-center overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible sm:flex-wrap sm:justify-center gap-2 sm:gap-3 mt-5 sm:mt-6 text-sm no-scrollbar">
        <span className="font-medium mr-1 sm:mr-2 text-gray-500 flex-shrink-0">Try asking:</span>
        <button onClick={() => setQuery('JEE Advanced Syllabus 2026')} className="flex-shrink-0 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium hover:shadow-lg hover:shadow-blue-200 transition-all hover:-translate-y-0.5">
          "JEE Advanced 2026"
        </button>
        <button onClick={() => setQuery('How to score 700+ in NEET?')} className="flex-shrink-0 px-4 py-1.5 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium hover:shadow-lg hover:shadow-green-200 transition-all hover:-translate-y-0.5">
          "700+ in NEET?"
        </button>
        <button onClick={() => setQuery('Best foundation course for class 10')} className="flex-shrink-0 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:shadow-lg hover:shadow-purple-200 transition-all hover:-translate-y-0.5">
          "Class 10 Foundation"
        </button>
      </div>
    </motion.div>
  );
};
