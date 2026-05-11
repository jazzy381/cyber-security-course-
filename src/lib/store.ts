import { useState, useEffect } from 'react';
import { curriculum } from '../data/curriculum';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export interface AppState {
  currentModuleIndex: number;
  xp: number;
  messages: ChatMessage[];
}

const STORAGE_KEY = 'ethicai-state';

const defaultState: AppState = {
  currentModuleIndex: 0,
  xp: 0,
  messages: []
};

export function useAppState() {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Failed to load state", e);
    }
    return defaultState;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addMessage = (role: 'user' | 'model', text: string) => {
    setState(prev => ({
      ...prev,
      messages: [...prev.messages, { id: crypto.randomUUID(), role, text }]
    }));
  };

  const updateLatestModelMessage = (updater: string | ((prev: string) => string)) => {
    setState(prev => {
      const newMessages = [...prev.messages];
      const lastMessageIndex = newMessages.length - 1;
      if (lastMessageIndex >= 0 && newMessages[lastMessageIndex].role === 'model') {
        const currentText = newMessages[lastMessageIndex].text;
        const newText = typeof updater === 'function' ? updater(currentText) : updater;
        newMessages[lastMessageIndex] = {
          ...newMessages[lastMessageIndex],
          text: newText
        };
      }
      return { ...prev, messages: newMessages };
    });
  };

  const completeModule = () => {
    setState(prev => {
      const nextIndex = Math.min(prev.currentModuleIndex + 1, curriculum.length - 1);
      return {
        ...prev,
        currentModuleIndex: nextIndex,
        xp: prev.xp + 100, // Reward 100 XP per module
        // Reset messages on new module optionally, or keep a continuous log. Let's keep a continuous log but indicate module shift.
      };
    });
  };
  
  const resetProgress = () => {
    setState(defaultState);
  }

  return { state, addMessage, updateLatestModelMessage, completeModule, resetProgress };
}
