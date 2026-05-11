import { useEffect, useRef, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatBubble } from './components/ChatBubble';
import { ChatInput } from './components/ChatInput';
import { useAppState } from './lib/store';
import { curriculum } from './data/curriculum';
import { generateTeacherResponse } from './lib/gemini';
import { motion, AnimatePresence } from 'motion/react';
import { TerminalSquare } from 'lucide-react';

export default function App() {
  const { state, addMessage, updateLatestModelMessage, completeModule, resetProgress } = useAppState();
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [state.messages, isTyping]);

  const currentModule = curriculum[state.currentModuleIndex];
  const previousModules = curriculum.slice(0, state.currentModuleIndex).map(m => m.title).join(", ");

  const systemInstruction = `
You are an expert Cybersecurity and AI Ethical Hacking teacher. You are instructing a beginner.
The user is currently on Module ${state.currentModuleIndex + 1}: "${currentModule.title}".
Key concepts to cover: ${currentModule.keyConcepts.join(", ")}.
${previousModules ? `Previously covered topics that you MUST briefly weave into your tasks for spaced repetition: ${previousModules}` : ''}

CRITICAL RULES:
1. Break down concepts simply using analogies.
2. Teach ONE small sub-concept, then immediately ask a question or give a rapid-fire task. Do not lecture for pages.
3. Keep the tone "hacker-esque", encouraging, and educational. Call the user "Initiate".
4. VERY IMPORTANT: When the user correctly answers questions confirming they understand ALL key concepts of this module, YOU MUST include the EXACT string "[MODULE_COMPLETE]" in your final response for this module. This string triggers the system to advance them. Only do this if they actually demonstrated understanding.
  `;

  // Start the conversation if no messages exist
  useEffect(() => {
    if (state.messages.length === 0 && !isTyping) {
      handleSend("Initialize learning sequence.");
    }
  }, []);

  const handleSend = async (text: string) => {
    if (isTyping) return;
    
    // Determine if it's the invisible auto-init message
    const isAutoInit = text === "Initialize learning sequence." && state.messages.length === 0;
    
    if (!isAutoInit) {
      addMessage('user', text);
    }
    
    setIsTyping(true);
    addMessage('model', ''); // Placeholder for streaming

    try {
      const messagesForApi = state.messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      
      if (!isAutoInit) {
        messagesForApi.push({ role: 'user', parts: [{ text }] });
      } else {
        messagesForApi.push({ role: 'user', parts: [{ text: "Hello Teacher, I have 0 knowledge in cybersecurity and AI ethical hacking, but I want to learn. Let's start the course." }]});
      }

      let isCompletedTriggered = false;

      const fullResponse = await generateTeacherResponse(
        systemInstruction,
        messagesForApi,
        (chunk) => {
          updateLatestModelMessage((prev) => {
            const newText = prev + chunk;
            if (newText.includes('[MODULE_COMPLETE]') && !isCompletedTriggered) {
              isCompletedTriggered = true;
              completeModule();
            }
            return newText.replace(/\[MODULE_COMPLETE\]/g, ''); // hide the token without trimming
          });
        }
      );

      // Fallback check in case the chunking missed the exact string
      if (fullResponse.includes('[MODULE_COMPLETE]') && !isCompletedTriggered) {
         completeModule();
      }

    } catch (error) {
      console.error(error);
      updateLatestModelMessage("SYSTEM_ERROR: Connection to AI core lost. Please check your API key configuration.");
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500/30">
      <Sidebar currentModuleIndex={state.currentModuleIndex} xp={state.xp} />
      
      <main className="flex-1 flex flex-col min-w-0 bg-[#0a0a0a] relative">
        {/* Subtle background grid */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay pointer-events-none" />
        
        <header className="h-16 flex items-center justify-between px-6 border-b border-zinc-800/80 bg-zinc-950/50 backdrop-blur z-10 sticky top-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-zinc-400 font-mono">TUTOR.LINK_ESTABLISHED</span>
            </div>
          </div>
          <button 
            onClick={resetProgress}
            className="text-xs text-zinc-500 hover:text-red-400 transition-colors font-mono uppercase tracking-wider"
          >
            Reset_Sys
          </button>
        </header>

        <div className="flex-1 overflow-y-auto" ref={scrollRef}>
          <div className="max-w-4xl mx-auto py-8 flex flex-col justify-end min-h-full">
            {state.messages.length === 0 && isTyping && (
                <div className="flex items-center justify-center h-full text-zinc-500">
                  <TerminalSquare className="w-8 h-8 animate-pulse text-emerald-500/50" />
                </div>
            )}
            
            {state.messages.map((message, i) => (
              <ChatBubble key={message.id || i} role={message.role} content={message.text} />
            ))}
            
            <AnimatePresence>
              {isTyping && state.messages.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-4 md:px-8 py-4"
                >
                  <div className="flex items-center gap-2 text-xs text-emerald-500/70 font-mono">
                     <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" />
                     <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-75" />
                     <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-150" />
                     <span className="ml-2 uppercase tracking-widest text-[10px]">Processing response...</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="relative z-10">
           <ChatInput onSend={handleSend} disabled={isTyping} />
        </div>
      </main>
    </div>
  );
}
