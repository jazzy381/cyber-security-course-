import { useState, useRef, useEffect } from 'react';
import { Send, Terminal } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!disabled && inputRef.current) {
      inputRef.current.focus();
    }
  }, [disabled]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim() && !disabled) {
      onSend(value.trim());
      setValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    // Auto-resize
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
  };

  return (
    <div className="p-4 md:p-6 bg-zinc-950/80 backdrop-blur-md border-t border-zinc-800">
      <div className="max-w-4xl mx-auto">
        <form 
          onSubmit={handleSubmit}
          className={cn(
            "relative flex items-end gap-2 bg-zinc-900 border transition-colors rounded-xl overflow-hidden",
            disabled ? "border-zinc-800 opacity-70" : "border-zinc-700 focus-within:border-emerald-500/50"
          )}
        >
          <div className="pl-4 pb-3.5 pt-3.5 text-zinc-500">
            <Terminal className="w-5 h-5" />
          </div>
          <textarea
            ref={inputRef}
            disabled={disabled}
            value={value}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder={disabled ? "AI is typing..." : "Execute command or type answer..."}
            className="flex-1 max-h-[200px] min-h-[44px] bg-transparent text-zinc-100 placeholder:text-zinc-600 resize-none py-3.5 focus:outline-none focus:ring-0 text-sm leading-relaxed"
            rows={1}
          />
          <button
            type="submit"
            disabled={!value.trim() || disabled}
            className="p-3.5 m-1 rounded-lg bg-emerald-600 text-zinc-950 hover:bg-emerald-500 disabled:opacity-50 disabled:bg-zinc-800 disabled:text-zinc-500 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <div className="mt-2 text-center text-[10px] text-zinc-600 font-mono uppercase tracking-widest">
          SYSTEM_READY // AWAITING_INPUT
        </div>
      </div>
    </div>
  );
}
