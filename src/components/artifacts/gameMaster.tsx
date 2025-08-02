import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Select, SelectItem, SelectContent, SelectTrigger, SelectValue } from '../ui/select';
import { useWebSocketLogger } from '../websocket';
import { AdminRequestMessage, AssistanceResponseMessage } from '../MessageContext';
import GameLoader from '../utils/gameLoader';
import { Button } from '../custom_ui/button';
import { Edit2Icon, RefreshCw, TimerResetIcon, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import Chat from '../Chat'
import { handleScreenshot } from './utils/utils';
import { gameInfo } from './gameInfo';
import { SPEAKOUT } from '../websocket';

type GameKey = keyof typeof gameInfo;

interface GameComponentProps {
  currentGame: string;
  sendAdminMessage: (role: string, content: string, onComplete?: () => void) => Promise<string>;
}

const GameComponent = ({ currentGame, sendAdminMessage }: GameComponentProps) => {
  const gameKey = gameInfo[currentGame] ? currentGame : 'template-game';
  const Game = gameInfo[gameKey].game;

  return (
    <div className="font-jersey h-full">
      <Game sendAdminMessage={sendAdminMessage} />
    </div>
  );
}

interface GameStateProviderWrapperProps {
  setComponentRef: (componentRef: React.RefObject<HTMLDivElement>) => void;
}

export const GameStateProviderWrapper = ({ setComponentRef }: GameStateProviderWrapperProps) => {
  const searchParams = useSearchParams();
  const gameParam = searchParams?.get('game') as GameKey;
  const [currentGame, setCurrentGame] = useState<GameKey>(gameParam || 'template-game');
  const gameKey = gameInfo[currentGame] ? currentGame : 'template-game';
  const Provider = gameInfo[gameKey].provider

  const { reconnectWebSocket } = useWebSocketLogger()
  
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (gameParam && gameParam !== currentGame) {
      reconnectWebSocket();
      setCurrentGame(gameParam);
    }
  }, [gameParam]);

  return (
    <Provider>
      <MathGamesContainer currentGame={currentGame} setCurrentGame={setCurrentGame} setComponentRef={setComponentRef} isClient={isClient} />
    </Provider>
  );
};

interface MathGamesContainerProps {
  currentGame: GameKey;
  setCurrentGame: (game: GameKey) => void;
  isClient: boolean;
  setComponentRef: (componentRef: React.RefObject<HTMLDivElement>) => void;
}

const MathGamesContainer = ({ currentGame, setCurrentGame, setComponentRef, isClient }: MathGamesContainerProps) => {
  const componentRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  
  const [loading, setLoading] = useState(false);
  const { sendLog, addToChat, isConnected } = useWebSocketLogger()
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isNarrationEditorOpen, setIsNarrationEditorOpen] = useState(false);
  const [isDevToolsExpanded, setIsDevToolsExpanded] = useState(false);
  const { gameStateRef, getDescription } = gameInfo[currentGame]?.useState() || {};

  const sendAdminMessage = async (role: string, content: string, onComplete?: () => void): Promise<string> => {
    if (!isClient) return '';

    const messageId = crypto.randomUUID();

    if (role == 'admin') {
      sendLog({
        messageId,
        type: 'admin',
        timestamp: new Date().toISOString(),
        content: content,
        role: role,
        image: await handleScreenshot(componentRef),
        desc: getDescription?.(),
        gameState: '',
      } as AdminRequestMessage);
      onComplete?.();
    } else if (role == 'agent') {
      addToChat({
        messageId,
        type: 'agent',
        timestamp: new Date().toISOString(),
        content: content,
        role: 'agent',
      } as AssistanceResponseMessage, onComplete);
      if (!SPEAKOUT) {
        onComplete?.();
      }
    }

    return messageId;
  };

  // Chat is now always visible - no keyboard shortcut needed

  useEffect(() => {
    const updatePageContent = async () => {
      if (componentRef.current && isClient) {
        setComponentRef(componentRef);
      }
    };

    const observer = new MutationObserver(updatePageContent);

    if (componentRef.current && isClient) {
      observer.observe(componentRef.current, {
        attributes: true,
        childList: true,
        subtree: true,
        characterData: true
      });
    }

    updatePageContent();

    return () => observer.disconnect();
  }, [currentGame, isClient]);

  const handleGameChange = (value: GameKey) => {
    if (!isClient) return;
    setLoading(true);
    router.push(`?game=${value}`);
    setTimeout(() => {
      setCurrentGame(value);
      setLoading(false);
    }, 1000);
  };

  const handleReloadGame = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  if (!isClient) return null;

  return (
    <div className="flex h-screen">
      {/* Chat Sidebar - Always Visible */}
      <div className="w-[25%] min-w-[350px] pl-2 pb-2 flex flex-col gap-2">
        {/* Collapsible Dev Tools */}
        <div className="w-full">
          {/* Minimized Dev Tools (Default State) */}
          {!isDevToolsExpanded && (
            <div 
              className="h-3 flex items-center justify-end px-2 cursor-pointer hover:bg-gray-50/50 transition-colors duration-200 absolute top-0 right-2 z-10"
              onClick={() => setIsDevToolsExpanded(true)}
              title="Show dev tools"
            >
              <ChevronDown className="h-3 w-3 text-gray-300 hover:text-gray-500 opacity-30 hover:opacity-70" />
            </div>
          )}

          {/* Expanded Dev Tools */}
          {isDevToolsExpanded && (
            <div className="bg-gray-50 rounded-md p-2 border">
              <div className="flex items-center justify-between w-full text-xs mb-2">
                <Select value={currentGame ?? ''} onValueChange={(value) => handleGameChange(value as GameKey)}>
                  <SelectTrigger className="p-1 border-border rounded-md text-xs h-8 w-[60%]">
                    <SelectValue placeholder="Select a game" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.keys(gameInfo).map((gameKey) => (
                      <SelectItem key={gameKey} value={gameKey} className="text-xs">
                        {gameKey}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {/* Compact dev tools */}
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsEditorOpen(true)}
                    className="h-8 w-8 p-0"
                    title="Edit GameState"
                  >
                    <Edit2Icon className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleReloadGame}
                    className="h-8 w-8 p-0"
                    title="Reload Game"
                  >
                    <RefreshCw className="h-3 w-3" />
                  </Button>
                  
                  {/* Collapse Button */}
                  <button
                    onClick={() => setIsDevToolsExpanded(false)}
                    className="p-1 hover:bg-gray-200 rounded transition-colors duration-200"
                    title="Hide dev tools"
                  >
                    <ChevronUp className="h-3 w-3 text-gray-400 hover:text-gray-600" />
                  </button>
                </div>
              </div>
              
              {/* Keep editors as modals */}
              <GameStateEditor
                gameKey={currentGame}
                isOpen={isEditorOpen}
                onClose={() => setIsEditorOpen(false)}
                initialState={gameInfo[currentGame].initialGameState}
              />
              <NarrationEditor
                isOpen={isNarrationEditorOpen}
                onClose={() => setIsNarrationEditorOpen(false)}
                gameKey={currentGame}
                initialNarrations={gameInfo[currentGame].narrations || {}}
              />
            </div>
          )}
        </div>

        {/* Chat takes up most of the space */}
        <div className="flex-1 h-full w-full overflow-y-auto">
          <Chat
            desc={getDescription?.()}
            componentRef={componentRef}
            gameState={gameStateRef}
          />
        </div>
        </div>

      {/* Main Game Area */}
      <div className="flex-1 border-r-border flex flex-col h-full overflow-auto">
        <div className="flex-1 h-full w-full overflow-y-auto" ref={componentRef}>
          {!isConnected || loading ? (
            <GameLoader />
          ) : (
            currentGame && (
              <div className="relative h-full w-full">
                <div className="relative h-full w-full overflow-auto">
                  <GameComponent currentGame={currentGame} sendAdminMessage={sendAdminMessage} />
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default MathGamesContainer;


interface GameStateEditorProps {
  isOpen: boolean;
  onClose: () => void;
  gameKey: string;
  initialState: any;
}

export function GameStateEditor({ isOpen, onClose, initialState, gameKey }: GameStateEditorProps) {
  const [testState, setTestState] = useState(() => {
    const savedState = localStorage.getItem(gameKey);
    return savedState || JSON.stringify(initialState, null, 2);
  });
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const savedState = localStorage.getItem(gameKey);
    setTestState(savedState || JSON.stringify(initialState, null, 2));
  }, [gameKey, initialState]);

  if (!isOpen) return null;

  const handleApply = () => {
    try {
      localStorage.setItem(gameKey, testState);
      window.location.reload();
    } catch (e) {
      setError("Invalid JSON");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-2 rounded-lg max-w-3xl w-full mx-4">
        <div className="flex justify-between mx-2 items-center">
          <h2 className="text-xl font-bold">Edit Game State</h2>
        </div>
        <div className="space-y-4">
          <div>
            <textarea
              value={testState || "State not found"}
              onChange={(e) => setTestState(e.target.value)}
              className="w-full min-h-[70vh] h-full font-mono text-sm p-4 border rounded-lg"
            />
          </div>
          {error && <p className="text-red-500">{error}</p>}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button variant="outline" onClick={handleApply}>Apply Game State</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface NarrationEditorProps {
  isOpen: boolean;
  onClose: () => void;
  gameKey: string;
  initialNarrations: any;
}

export function NarrationEditor({ isOpen, onClose, initialNarrations, gameKey }: NarrationEditorProps) {
  const narrationStorageKey = `${gameKey}-narrations`;
  const [testNarrations, setTestNarrations] = useState(() => {
    // Get stored narration overrides
    const savedNarrationsString = localStorage.getItem(narrationStorageKey);
    const savedNarrations = savedNarrationsString ? JSON.parse(savedNarrationsString) : {};
    
    // Create a merged narrations object (defaults + overrides)
    const mergedNarrations = { ...initialNarrations };
    
    // Apply any overrides from localStorage
    Object.keys(savedNarrations).forEach(key => {
      if (mergedNarrations[key]) {
        mergedNarrations[key] = { ...mergedNarrations[key], ...savedNarrations[key] };
      }
    });
    
    return JSON.stringify(mergedNarrations, null, 2);
  });
  const [error, setError] = useState<string>("");

  useEffect(() => {
    // Get stored narration overrides
    const savedNarrationsString = localStorage.getItem(narrationStorageKey);
    const savedNarrations = savedNarrationsString ? JSON.parse(savedNarrationsString) : {};
    
    // Create a merged narrations object (defaults + overrides)
    const mergedNarrations = { ...initialNarrations };
    
    // Apply any overrides from localStorage
    Object.keys(savedNarrations).forEach(key => {
      if (mergedNarrations[key]) {
        mergedNarrations[key] = { ...mergedNarrations[key], ...savedNarrations[key] };
      }
    });
    
    setTestNarrations(JSON.stringify(mergedNarrations, null, 2));
  }, [gameKey, initialNarrations, narrationStorageKey]);

  if (!isOpen) return null;

  const handleApply = () => {
    try {
      // Parse the edited narrations
      const editedNarrations = JSON.parse(testNarrations);
      
      // Get the current overrides from localStorage
      const savedNarrationsString = localStorage.getItem(narrationStorageKey);
      const currentOverrides = savedNarrationsString ? JSON.parse(savedNarrationsString) : {};
      
      // Find which narrations have been modified from the defaults
      const newOverrides = { ...currentOverrides };
      
      Object.keys(editedNarrations).forEach(key => {
        // If this narration exists in the defaults
        if (initialNarrations[key]) {
          const defaultNarration = initialNarrations[key];
          const editedNarration = editedNarrations[key];
          
          const handleFieldChange = (field: string) => {
            if (editedNarration[field] !== defaultNarration[field]) {
              if (!newOverrides[key]) newOverrides[key] = {};
              newOverrides[key][field] = editedNarration[field];
            } else if (newOverrides[key] && (field === 'send' ? field in newOverrides[key] : newOverrides[key][field])) {
              delete newOverrides[key][field];
            }
          };

          // Check changes for each field
          ['content', 'role', 'send'].forEach(handleFieldChange);
          
          // If all properties are back to default, remove this narration from overrides
          if (newOverrides[key] && Object.keys(newOverrides[key]).length === 0) {
            delete newOverrides[key];
          }
        } else {
          // This is a new narration that doesn't exist in defaults
          newOverrides[key] = editedNarrations[key];
        }
      });
      
      // Save only the overrides to localStorage
      localStorage.setItem(narrationStorageKey, JSON.stringify(newOverrides));
      window.location.reload();
    } catch (e) {
      setError("Invalid JSON");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-2 rounded-lg max-w-3xl w-full mx-4">
        <div className="flex justify-between mx-2 items-center">
          <h2 className="text-xl font-bold">Edit Narrations</h2>
        </div>
        <div className="space-y-4">
          <div>
            <textarea
              value={testNarrations || "Narrations not found"}
              onChange={(e) => setTestNarrations(e.target.value)}
              className="w-full min-h-[70vh] h-full font-mono text-sm p-4 border rounded-lg"
            />
          </div>
          {error && <p className="text-red-500">{error}</p>}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button variant="outline" onClick={handleApply}>Apply Narrations</Button>
          </div>
        </div>
      </div>
    </div>
  );
} 