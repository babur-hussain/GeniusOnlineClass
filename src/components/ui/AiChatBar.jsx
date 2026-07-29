import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowUp, FaMicrophone, FaMagic } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { VoiceInput } from './VoiceInput';
import { SearchDropdown } from './SearchDropdown';
import { SuggestionPills } from './SuggestionPills';
import { ThinkingLoader } from './ThinkingLoader';

export const AiChatBar = ({ placeholder = "What do you want to learn today?" }) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // '/' or 'Ctrl+K' to focus
      if (e.key === '/' || (e.ctrlKey && e.key === 'k') || (e.metaKey && e.key === 'k')) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      // ESC to blur/close dropdown
      if (e.key === 'Escape') {
        inputRef.current?.blur();
        setIsFocused(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSubmit = (e, submittedQuery = query) => {
    if (e) e.preventDefault();
    if (!submittedQuery.trim()) return;

    setQuery(submittedQuery);
    setIsFocused(false);
    setIsThinking(true);

    // Simulate thinking before navigating to the answer page
    setTimeout(() => {
      setIsThinking(false);
      // Navigate to Answer Page and pass query in state or query params
      navigate(`/ask?q=${encodeURIComponent(submittedQuery)}`);
    }, 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto relative z-30">
      <form 
        onSubmit={handleSubmit}
        className="relative flex items-center w-full group"
      >
        <motion.div
          animate={isFocused ? { scale: 1.02 } : { scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
        
        <div className={`relative flex items-center w-full bg-[#111827]/80 backdrop-blur-xl rounded-full transition-all duration-300 ease-out shadow-[0_8px_30px_rgb(0,0,0,0.5)] border ${
          isFocused ? 'border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.3)]' : 'border-white/10'
        }`}>
          {/* Leading Icon (Sparkle/Magic) */}
          <div className="pl-6 pr-3 text-blue-400">
            <FaMagic size={20} className={isFocused ? "animate-pulse" : ""} />
          </div>

          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)} // Delay to allow dropdown clicks
            placeholder={placeholder}
            className="w-full py-4 sm:py-5 bg-transparent outline-none text-white text-base sm:text-lg lg:text-xl placeholder:text-white/40 placeholder:font-light"
          />

          {/* Trailing Actions */}
          <div className="pr-3 pl-2 flex items-center gap-2">
            {/* Keyboard shortcut hint */}
            <div className="hidden md:flex items-center gap-1 px-2 py-1 rounded bg-white/5 border border-white/10 text-white/40 text-xs font-mono select-none">
              <span className="text-[10px]">⌘</span>K
            </div>

            {/* Voice Input Button */}
            <button
              type="button"
              onClick={() => setIsVoiceOpen(true)}
              className="p-2.5 sm:p-3 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all"
            >
              <FaMicrophone size={18} />
            </button>

            {/* Submit Button */}
            <motion.button 
              whileTap={{ scale: 0.9 }}
              type="submit"
              disabled={!query.trim() || isThinking}
              className={`flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all shadow-lg ${
                query.trim() 
                  ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-blue-500/30 hover:shadow-blue-500/50' 
                  : 'bg-white/10 text-white/30 cursor-not-allowed'
              }`}
            >
              <FaArrowUp size={16} />
            </motion.button>
          </div>
        </div>

        {/* Dropdown Suggestions */}
        <SearchDropdown 
          isOpen={isFocused && query.length >= 0} 
          query={query} 
          onSelect={(val) => handleSubmit(null, val)} 
        />
      </form>

      <ThinkingLoader isVisible={isThinking} />
      <SuggestionPills onSelect={(val) => handleSubmit(null, val)} />
      <VoiceInput isOpen={isVoiceOpen} onClose={() => setIsVoiceOpen(false)} />
    </div>
  );
};
