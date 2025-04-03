import { GameState } from "./game-state";

interface ValidationResult {
  isValid: boolean;
  reason: string;
}

export default function checkGameStateLimits(state?: Partial<GameState>): ValidationResult {
  if (!state) return { isValid: false, reason: "No game state provided" };

  if (state.state1) {

    if (state.state1.key && (
      state.state1.key.numerator !== 1 ||
      state.state1.key.denominator_1 !== 1 ||
      state.state1.key.denominator_2 !== 2
    )) {
      return { isValid: false, reason: "State1: key values must match the expected values" };
    }
  }

  if (state.state2) {

    if (state.state2.key && (
      state.state2.key.numerator !== 1 ||
      state.state2.key.denominator_1 !== 1 ||
      state.state2.key.denominator_2 !== 5
    )) {
      return { isValid: false, reason: "State2: key values must match the expected values" };
    }
  }

  if (state.state3) {
  
    if (state.state3.key && (
      state.state3.key.numerator !== 1 ||
      state.state3.key.denominator_1 !== 2 ||
      state.state3.key.denominator_2 !== 2
    )) {
      return { isValid: false, reason: "State3: key values must match the expected values" };
    }
  }

  if (state.state4) {
    if (state.state4.key && (
      state.state4.key.numerator !== 3 ||
      state.state4.key.denominator_1 !== 2 ||
      state.state4.key.denominator_2 !== 2
    )) {
      return { isValid: false, reason: "State4: key values must match the expected values" };
    }
  }

  return {isValid: true, reason: ''};
};
