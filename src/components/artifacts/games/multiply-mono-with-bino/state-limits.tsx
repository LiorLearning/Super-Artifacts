import { GameState } from "./game-state";

interface ValidationResult {
  isValid: boolean;
  reason?: string;
}

export default function checkGameStateLimits(gameState: GameState): ValidationResult {
  // Validate screen
  if (!['first'].includes(gameState.screen)) {
    return {
      isValid: false,
      reason: "Invalid screen value"
    };
  }

  // Validate state1 step
  if (gameState.state1.step < 0 || gameState.state1.step > 4) {
    return {
      isValid: false,
      reason: "state1.step must be between 0 and 4"
    };
  }

  // Validate factor1Tiles
  if (gameState.state1.factor1Tiles.length > 3) {
    return {
      isValid: false,
      reason: "factor1Tiles cannot have more than 3 items"
    };
  }

  // Validate factor2Tiles
  if (gameState.state1.factor2Tiles.length > 3) {
    return {
      isValid: false,
      reason: "factor2Tiles cannot have more than 3 items"
    };
  }

  // Validate gridPlacements
  if (gameState.state1.gridPlacements.length > 9) {
    return {
      isValid: false,
      reason: "gridPlacements cannot have more than 9 items"
    };
  }

  // Validate incorrectAttempts
  if (gameState.state1.incorrectAttempts < 0 || gameState.state1.incorrectAttempts > 10) {
    return {
      isValid: false,
      reason: "incorrectAttempts must be between 0 and 10"
    };
  }

  return {
    isValid: true
  };
}
