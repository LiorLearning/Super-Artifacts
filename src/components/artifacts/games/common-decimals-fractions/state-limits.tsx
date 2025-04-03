import { GameState } from "./game-state";

interface ValidationResult {
  isValid: boolean;
  reason: string;
}

export default function checkGameStateLimits(state?: Partial<GameState>): ValidationResult {
  if (!state) return { isValid: false, reason: "No game state provided" };

  if (state.state1) {
    if (typeof state.state1.step !== 'number' || state.state1.step < 0) {
      return { isValid: false, reason: "State1: step must be a non-negative number" };
    }
    if (state.state1.key && (
      state.state1.key.level !== 1 ||
      state.state1.key.numerator !== 1 ||
      state.state1.key.denominator_1 !== 1 ||
      state.state1.key.denominator_2 !== 2
    )) {
      return { isValid: false, reason: "State1: key values must match the expected values" };
    }
  }

  if (state.state2) {
    if (typeof state.state2.step !== 'number' || state.state2.step < 0) {
      return { isValid: false, reason: "State2: step must be a non-negative number" };
    }
    if (state.state2.key && (
      state.state2.key.level !== 2 ||
      state.state2.key.numerator !== 1 ||
      state.state2.key.denominator_1 !== 1 ||
      state.state2.key.denominator_2 !== 5
    )) {
      return { isValid: false, reason: "State2: key values must match the expected values" };
    }
  }

  if (state.state3) {
    if (typeof state.state3.step !== 'number' || state.state3.step < 0) {
      return { isValid: false, reason: "State3: step must be a non-negative number" };
    }
    if (state.state3.key && (
      state.state3.key.level !== 3 ||
      state.state3.key.numerator !== 1 ||
      state.state3.key.denominator_1 !== 2 ||
      state.state3.key.denominator_2 !== 2
    )) {
      return { isValid: false, reason: "State3: key values must match the expected values" };
    }
  }

  if (state.state4) {
    if (typeof state.state4.step !== 'number' || state.state4.step < 0) {
      return { isValid: false, reason: "State4: step must be a non-negative number" };
    }
    if (state.state4.key && (
      state.state4.key.level !== 4 ||
      state.state4.key.numerator !== 3 ||
      state.state4.key.denominator_1 !== 2 ||
      state.state4.key.denominator_2 !== 2
    )) {
      return { isValid: false, reason: "State4: key values must match the expected values" };
    }
  }

  return {isValid: true, reason: ''};
};
