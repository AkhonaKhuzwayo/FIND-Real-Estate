import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send, Bot, ShieldAlert, ArrowDown, HelpCircle } from 'lucide-react';
import { ChatMessage } from '../types';

interface AIConciergeProps {
  externalPrompt?: string | null;
  onClearExternalPrompt?: () => void;
}

export default function AIConcierge({ externalPrompt, onClearExternalPrompt }: AIConciergeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      sender: 'assistant',
      text: "Welcome, client. I am your **FIND AI Concierge**. I possess fully integrated knowledge of our active real estate catalog in Philadelphia, Miami, and New York.\n\nAsk me to:\n- **Recommend active luxury properties** by location or price.\n- **Introduce our partners** (Eleanor Sterling, Marcus Vance, Sienna Brooks).\n- **Isolate architectural structures** like Penthouse gardens or Cantilevered Concrete structures.\n- **Roughly estimate monthly private mortgage loans**.\n\nHow may I guild your spatial journey today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Monitor external prompts (such as clicking 'Introduce Eleanor' inside Directory)
  useEffect(() => {
    if (externalPrompt) {
      setIsOpen(true);
      sendDirectMessage(externalPrompt);
      if (onClearExternalPrompt) onClearExternalPrompt();
    }
  }, [externalPrompt]);

  // Scroll to bottom whenever messages list grows
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const sendDirectMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Append user message
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      // Proxy call to Express `/api/chat` router
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: textToSend,
          history: messages.slice(-8) // limit history payload context size
        })
      });

      if (!response.ok) {
        throw new Error('API communication link failed.');
      }

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'assistant',
        text: data.text,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);

    } catch (err: any) {
      console.error(err);
      // Fallback response inside sandbox if something is down or blocked
      const fallbackMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: "I apologize. I ran into minor network static while retrieving listings details. Eleanor Sterling would are delighted to discuss this listing with you physically at our Philadelphia office. Would you like me to book a call?",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const txt = inputValue;
    setInputValue('');
    sendDirectMessage(txt);
  };

  const presetTags = [
    "Find houses in Philadelphia under $4M",
    "Show me modern concrete villas",
    "Calculate mortgage for $3.45M",
    "Schedule tour with Eleanor Sterling"
  ];

  return (
    <>
      {/* Floating Trigger Button on bottom-right corner */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          id="ai-concierge-trigger"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-none bg-art-ink hover:bg-art-accent text-art-bg hover:text-white shadow-[6px_6px_0px_var(--color-art-accent)] flex items-center justify-center cursor-pointer border border-art-line relative group transition-colors duration-300"
          title="Open FIND AI Concierge"
        >
          <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
          {/* Active status pulse indicator ring */}
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-art-accent border border-white animate-pulse" />
        </motion.button>
      </div>

      {/* Pop-open Chat Panel overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai-concierge-panel"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="fixed bottom-24 right-6 w-full max-w-[420px] h-[580px] bg-white border border-art-line rounded-none flex flex-col justify-between shadow-[16px_16px_0px_var(--color-art-ink)] z-40 text-art-ink overflow-hidden"
          >
            {/* Elegant Header */}
            <div className="bg-art-bg border-b border-art-line px-5 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="p-1.5 rounded-none bg-white border border-art-line">
                  <Bot className="w-4 h-4 text-art-accent animate-pulse" />
                </div>
                <div className="text-left">
                  <h4 className="font-serif font-black italic text-sm text-art-ink flex items-center space-x-1.5">
                    <span>FIND AI Concierge</span>
                  </h4>
                  <p className="text-[10px] font-mono text-art-accent font-bold uppercase tracking-widest">Active • Live Registry Model</p>
                </div>
              </div>

              <button
                id="close-ai-panel"
                onClick={() => setIsOpen(false)}
                className="text-art-muted hover:text-art-ink transition-colors cursor-pointer"
                title="Minimize chat"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Scrolling Chat history workspace */}
            <div
              id="ai-chat-scroller"
              ref={scrollRef}
              className="flex-1 p-5 overflow-y-auto space-y-4 text-xs select-text selection:bg-art-bg bg-[#fbfaf9]"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-none px-4 py-3 leading-relaxed border text-left ${
                      message.sender === 'user'
                        ? 'bg-art-ink text-art-bg border-art-ink rounded-tr-none'
                        : 'bg-art-bg text-art-ink border-art-line rounded-tl-none font-sans font-light'
                    }`}
                  >
                    {/* Minimal markdown helper parser */}
                    <div className="whitespace-pre-wrap space-y-2">
                      {message.text.split('\n\n').map((paragraph, i) => {
                        // Check lists inside bullets
                        if (paragraph.startsWith('-')) {
                          return (
                            <ul key={i} className="list-disc pl-4 space-y-1">
                              {paragraph.split('\n').map((item, id) => {
                                const sanitizedItem = item.replace(/^\-\s+/, '');
                                return <li key={id}>{sanitizedItem.replace(/\*\*(.*?)\*\*/g, '$1')}</li>;
                              })}
                            </ul>
                          );
                        }
                        
                        // Bold parsing markdown fallback helper
                        const parts = paragraph.split(/\*\*(.*?)\*\*/g);
                        return (
                          <p key={i}>
                            {parts.map((p, index) => 
                              index % 2 === 1 ? <strong key={index} className="font-semibold text-art-accent">{p}</strong> : p
                            )}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-art-bg border border-art-line text-art-accent rounded-none px-4 py-2.5 rounded-tl-none flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-art-accent animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-art-accent animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-art-accent animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Controls / Text inputs */}
            <div className="p-4 bg-white border-t border-art-line space-y-3">
              {/* Presets labels shortcut tags */}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-1.5 max-w-full overflow-hidden">
                  {presetTags.map((tag, i) => (
                    <button
                      id={`preset-tag-${i}`}
                      key={i}
                      onClick={() => {
                        setInputValue('');
                        sendDirectMessage(tag);
                      }}
                      className="text-[9px] font-mono text-art-ink hover:text-art-bg bg-white hover:bg-art-ink border border-art-line px-2 py-1 rounded-none transition-colors text-left cursor-pointer"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              )}

              {/* Text submission input */}
              <form id="ai-chat-sender-form" onSubmit={handleSend} className="relative flex items-center">
                <input
                  id="ai-chat-input"
                  type="text"
                  placeholder="Request curated villa matches..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isTyping}
                  className="w-full bg-art-bg border border-art-line hover:border-art-accent focus:border-art-ink rounded-none px-4 py-3 pr-10 text-xs text-art-ink focus:outline-none placeholder-art-muted disabled:opacity-50"
                />
                <button
                  id="ai-chat-send-submit"
                  type="submit"
                  disabled={isTyping || !inputValue.trim()}
                  className="absolute right-2 p-2 rounded-none bg-white hover:bg-art-ink text-art-accent hover:text-art-bg hover:border-art-ink border border-art-line transition-colors disabled:opacity-30 cursor-pointer"
                  title="Send message"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
