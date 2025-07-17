import { GameState } from "./game-state";

interface ValidationResult {
  isValid: boolean;
  reason: string;
}

export default function checkGameStateLimits(state?: Partial<GameState>): ValidationResult {
  if (!state) return { isValid: false, reason: "No game state provided" };

  if (state.state1) {
    if (typeof state.state1.word !== 'string' || !state.state1.word.includes('Screen')) {
      return { isValid: false, reason: "state1.word must be a string containing 'Screen'" };
    }
  }

  if (state.state2) {
    if (typeof state.state2.word !== 'string' || !state.state2.word.includes('Screen')) {
      return { isValid: false, reason: "state2.word must be a string containing 'Screen'" };
    }
  }

  return {isValid: true, reason: ''};
};
