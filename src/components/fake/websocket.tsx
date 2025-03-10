'use client'

import React, { createContext, useCallback, useContext } from 'react';
import { WifiOff, Wifi } from 'lucide-react';
import { Message } from '../MessageContext';

export const SPEAKOUT = (process.env.NEXT_PUBLIC_PROD === 'true');

type WebSocketContextType = {
  isConnected: boolean;
  sendLog: (message: Message | Blob) => void;
  addToChat: (message: Message, onComplete?: () => void) => void;
  toggleAudio: (message: Message) => void;
  handleStopAudio: () => void;
  reconnectWebSocket: () => void;
};

// Create the WebSocket context
const WebSocketContext = createContext<WebSocketContextType | null>(null);

interface WebSocketProviderProps {
  children: React.ReactNode;
}
// WebSocket Provider Component
export const WebSocketProvider: React.FC<WebSocketProviderProps> = ({ children }) => {
  const isConnected = true;

  const reconnectWebSocket = useCallback(() => {}, []);

  const toggleAudio = useCallback(async (message: Message) => {}, []);
  
  const sendLog = useCallback(() => {}, []);
  
  const addToChat = useCallback(() => {}, []);
  
  const handleStopAudio = useCallback(() => {}, []);

  const contextValue = React.useMemo(() => ({
    isConnected,
    reconnectWebSocket,
    toggleAudio,
    sendLog,
    addToChat,
    handleStopAudio
  }), [isConnected, reconnectWebSocket, toggleAudio, sendLog, addToChat, handleStopAudio]);

  return (
    <WebSocketContext.Provider value={contextValue}>
      {children}
    </WebSocketContext.Provider>
  );
};

// Custom hook to use the WebSocket context
export const useWebSocketLogger = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocketLogger must be used within a WebSocketProvider');
  }
  return context;
};

export const WebSocketStatus: React.FC = () => {
  const { isConnected } = useWebSocketLogger();
  
  return (
    <div className="p-2 rounded-full flex gap-4 items-center justify-center">
      {isConnected ? <Wifi className="text-green-500" /> : <WifiOff className="text-red-500" />}
    </div>
  );
};