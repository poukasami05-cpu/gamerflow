import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Loader2, 
  Trash2, 
  BrainCircuit,
  Globe
} from 'lucide-react';
import { chatWithAssistant, performDeepAnalysis } from '@/services/geminiService';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isThinking?: boolean;
}

export function GeminiChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! I'm your GamerFlow AI assistant. I can help you analyze inventory, predict sales trends, or even help you with store strategy. How can I help you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isThinkingMode, setIsThinkingMode] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      let response: string;
      if (isThinkingMode) {
        response = await performDeepAnalysis(input);
      } else {
        response = await chatWithAssistant(input);
      }

      const assistantMessage: Message = {
        role: 'assistant',
        content: response,
        timestamp: new Date(),
        isThinking: isThinkingMode
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat failed:", error);
      toast.error("AI Assistant is currently unavailable.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col bg-card border border-border rounded-3xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="px-8 py-6 border-b border-border bg-muted/30 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-black text-foreground uppercase tracking-tight flex items-center gap-2">
              GamerFlow AI
              <Badge className="bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-widest px-2 py-0.5">Pro</Badge>
            </h3>
            <p className="text-xs text-muted-foreground font-medium flex items-center gap-1">
              <Globe className="w-3 h-3 text-emerald-500" />
              Connected to Google Search Grounding
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setIsThinkingMode(!isThinkingMode)}
            className={cn(
              "h-10 px-4 rounded-xl border-border text-xs font-bold uppercase tracking-widest transition-all",
              isThinkingMode ? "bg-primary text-primary-foreground border-primary" : "bg-muted/30 text-muted-foreground hover:text-foreground"
            )}
          >
            <BrainCircuit className={cn("w-4 h-4 mr-2", isThinkingMode && "animate-pulse")} />
            Thinking Mode
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setMessages([messages[0]])} className="text-muted-foreground hover:text-rose-500">
            <Trash2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Chat Area */}
      <ScrollArea className="flex-1 p-8" ref={scrollRef}>
        <div className="space-y-8 max-w-4xl mx-auto">
          {messages.map((msg, i) => (
            <div key={i} className={cn(
              "flex gap-4",
              msg.role === 'user' ? "flex-row-reverse" : "flex-row"
            )}>
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border",
                msg.role === 'user' 
                  ? "bg-primary border-primary text-primary-foreground" 
                  : "bg-muted border-border text-primary"
              )}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className={cn(
                "flex flex-col space-y-2 max-w-[80%]",
                msg.role === 'user' ? "items-end" : "items-start"
              )}>
                {msg.isThinking && (
                  <Badge variant="outline" className="bg-primary/10 border-primary/20 text-primary text-[8px] uppercase tracking-widest mb-1">
                    <BrainCircuit className="w-3 h-3 mr-1" />
                    Strategic Analysis
                  </Badge>
                )}
                <div className={cn(
                  "p-4 rounded-2xl text-sm leading-relaxed shadow-lg",
                  msg.role === 'user' 
                    ? "bg-primary text-primary-foreground rounded-tr-none" 
                    : "bg-muted text-foreground rounded-tl-none border border-border"
                )}>
                  {msg.content}
                </div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-primary">
                <Bot className="w-5 h-5" />
              </div>
              <div className="flex flex-col space-y-2">
                <div className="p-4 bg-muted text-muted-foreground rounded-2xl rounded-tl-none border border-border flex items-center gap-3">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm font-medium italic">
                    {isThinkingMode ? "GamerFlow AI is performing deep strategic analysis..." : "GamerFlow AI is typing..."}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-8 bg-muted/30 border-t border-border">
        <div className="max-w-4xl mx-auto relative">
          <textarea 
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={isThinkingMode ? "Ask for a strategic analysis..." : "Ask anything about your store..."}
            className="w-full bg-muted/30 border border-border text-foreground rounded-2xl py-4 pl-6 pr-32 outline-none focus:ring-2 focus:ring-primary resize-none shadow-2xl placeholder:text-muted-foreground"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <Button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="h-10 px-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-bold group"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                <>
                  Send
                  <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </div>
        </div>
        <p className="text-center text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-4">
          GamerFlow AI can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
}
