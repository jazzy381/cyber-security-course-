import { curriculum } from '../data/curriculum';
import { cn } from '../lib/utils';
import { Lock, Unlock, CheckCircle2, Shield, Flame } from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  currentModuleIndex: number;
  xp: number;
}

export function Sidebar({ currentModuleIndex, xp }: SidebarProps) {
  return (
    <div className="w-80 h-screen flex-shrink-0 border-r border-zinc-800 bg-zinc-950 flex flex-col hide-scrollbar">
      <div className="p-6 border-b border-zinc-800">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded">
            <Shield className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <h1 className="font-bold text-zinc-100 tracking-tight leading-tight">EthicAI</h1>
            <p className="text-xs text-zinc-400 font-mono">Cyber Academy</p>
          </div>
        </div>
        
        <div className="p-4 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1">Total XP</p>
            <p className="text-emerald-400 font-mono font-bold text-xl">{xp} <span className="text-sm text-zinc-500">XP</span></p>
          </div>
          <Flame className="w-8 h-8 text-orange-500/80" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <h2 className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-4 px-2">Course Curriculum</h2>
        
        {curriculum.map((module, index) => {
          const isCompleted = index < currentModuleIndex;
          const isActive = index === currentModuleIndex;
          const isLocked = index > currentModuleIndex;

          return (
            <motion.div
              initial={false}
              key={module.id}
              className={cn(
                "p-3 rounded-lg border transition-all duration-300",
                isActive ? "bg-indigo-500/10 border-indigo-500/30" : "bg-transparent",
                isLocked ? "border-transparent opacity-50" : "border-zinc-800",
                isCompleted && !isActive && "hover:bg-zinc-900 border-zinc-800/50"
              )}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : isActive ? (
                    <Unlock className="w-4 h-4 text-indigo-400" />
                  ) : (
                    <Lock className="w-4 h-4 text-zinc-600" />
                  )}
                </div>
                <div>
                  <h3 className={cn(
                    "text-sm font-medium mb-1",
                    isActive ? "text-indigo-400" : isCompleted ? "text-zinc-300" : "text-zinc-500"
                  )}>
                    {index + 1}. {module.title}
                  </h3>
                  {isActive && (
                    <p className="text-xs text-zinc-400 leading-relaxed mb-2">
                      {module.description}
                    </p>
                  )}
                  {isActive && (
                    <div className="flex flex-wrap gap-1">
                      {module.keyConcepts.map(c => (
                        <span key={c} className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-300 font-mono">
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
