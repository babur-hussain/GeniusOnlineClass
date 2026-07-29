import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChatLayout } from '../components/layout/ChatLayout';
import { TypingAnimation } from '../components/ui/TypingAnimation';
import { AiChatBar } from '../components/ui/AiChatBar';
import { FaBookmark, FaHistory, FaLightbulb, FaRobot, FaUser } from 'react-icons/fa';
import { motion } from 'framer-motion';

export const AnswerPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || 'Hello';
  const [isAnswering, setIsAnswering] = useState(true);
  const [answer, setAnswer] = useState('');
  
  // Simulate AI streaming response
  useEffect(() => {
    setIsAnswering(true);
    setAnswer('');
    
    const fetchAnswer = async () => {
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
              { role: "system", content: "You are a helpful academic assistant for Genius Online Classes. Provide a detailed, highly formatted response to the user's question using markdown." },
              { role: "user", content: query }
            ],
            max_tokens: 800
          })
        });

        const data = await res.json();
        
        if (data.choices && data.choices.length > 0 && data.choices[0].message) {
          setAnswer(data.choices[0].message.content);
        } else {
          setAnswer("I'm sorry, but I couldn't generate an answer at this time. Please try again.");
        }
      } catch (err) {
        setAnswer("Failed to connect to the AI service. Please check your network connection.");
      } finally {
        setIsAnswering(false);
      }
    };
    
    fetchAnswer();
  }, [query]);

  const SidebarContent = (
    <div className="space-y-8">
      <div>
        <h3 className="text-white/80 font-bold mb-4 flex items-center gap-2">
          <FaLightbulb className="text-yellow-400" />
          Suggested Questions
        </h3>
        <div className="space-y-2">
          {["What is the exam pattern?", "How to prepare effectively?", "Tell me about scholarships."].map((q, i) => (
            <div key={i} className="p-3 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer text-sm text-white/70 transition-colors">
              {q}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-white/80 font-bold mb-4 flex items-center gap-2">
          <FaHistory className="text-blue-400" />
          Recent History
        </h3>
        <div className="space-y-2">
          {["JEE Main Cutoff 2024", "NEET Biology Notes"].map((h, i) => (
            <div key={i} className="p-3 rounded-xl border border-white/5 text-sm text-white/50 truncate">
              {h}
            </div>
          ))}
        </div>
      </div>
      
      <div>
        <h3 className="text-white/80 font-bold mb-4 flex items-center gap-2">
          <FaBookmark className="text-purple-400" />
          Bookmarks
        </h3>
        <p className="text-white/40 text-sm">No bookmarks yet.</p>
      </div>
    </div>
  );

  return (
    <>
      <div className="fixed top-16 left-0 right-0 z-40 bg-[#0B1120]/80 backdrop-blur-md border-b border-white/10 py-3">
        <div className="max-w-4xl mx-auto px-4">
          <AiChatBar placeholder="Ask a follow up question..." />
        </div>
      </div>

      <ChatLayout sidebar={SidebarContent}>
        <div className="pt-20 pb-32 space-y-8">
          
          {/* User Query */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-4 justify-end"
          >
            <div className="bg-blue-600 text-white rounded-2xl rounded-tr-sm px-6 py-4 shadow-lg max-w-[85%]">
              <p className="text-lg">{query}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-1">
              <FaUser className="text-white/60" />
            </div>
          </motion.div>

          {/* AI Response */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0 mt-1 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <FaRobot />
            </div>
            <div className="bg-[#111827] border border-white/10 text-white/90 rounded-2xl rounded-tl-sm px-6 py-5 shadow-xl w-full">
              {isAnswering ? (
                <div className="flex items-center gap-2 text-blue-400">
                  <span className="animate-pulse font-medium">Genius is answering...</span>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              ) : (
                <div className="prose prose-invert prose-blue max-w-none">
                  <TypingAnimation text={answer} typingSpeed={5} />
                </div>
              )}
            </div>
          </motion.div>

        </div>
      </ChatLayout>
    </>
  );
};
