import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '../lib/utils';
import { User, TerminalSquare } from 'lucide-react';
import { motion } from 'motion/react';

interface ChatBubbleProps {
  role: 'user' | 'model';
  content: string;
}

export function ChatBubble({ role, content }: ChatBubbleProps) {
  const isUser = role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex w-full gap-4 px-4 md:px-8 py-6",
        isUser ? "bg-zinc-900/50" : "bg-transparent"
      )}
    >
      <div className="flex-shrink-0 flex items-start justify-center">
        <div className={cn(
          "w-8 h-8 rounded shrink-0 flex items-center justify-center border",
          isUser 
            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400" 
            : "border-indigo-500/30 bg-indigo-500/10 text-indigo-400"
        )}>
          {isUser ? <User size={18} /> : <TerminalSquare size={18} />}
        </div>
      </div>
      
      <div className="flex-1 min-w-0 prose prose-invert prose-emerald max-w-none">
        <ReactMarkdown 
          remarkPlugins={[remarkGfm]}
          components={{
            code({ node, inline, className, children, ...props }: any) {
              const match = /language-(\w+)/.exec(className || '')
              return !inline ? (
                <div className="rounded-md bg-zinc-950 border border-zinc-800 overflow-hidden my-4">
                  <div className="flex items-center px-4 py-1.5 bg-zinc-900 border-b border-zinc-800 text-xs text-zinc-400 font-mono">
                    {match ? match[1] : 'code'}
                  </div>
                  <pre className="!bg-transparent !m-0 p-4">
                    <code className={className} {...props}>
                      {children}
                    </code>
                  </pre>
                </div>
              ) : (
                <code className="bg-zinc-800 px-1.5 py-0.5 rounded text-emerald-300 font-mono text-sm" {...props}>
                  {children}
                </code>
              )
            }
          }}
        >
          {content || '...'}
        </ReactMarkdown>
      </div>
    </motion.div>
  );
}
