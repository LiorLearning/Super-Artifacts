import { useRef, useEffect, useCallback } from 'react';

interface TimingState {
  isPaused: boolean;
  speed: 'slow' | 'normal' | 'fast';
}

interface TimedCallback {
  id: string;
  callback: () => void;
  delay: number;
  startTime: number;
  remainingTime: number;
  timeoutId: NodeJS.Timeout | null;
  isActive: boolean;
}

class TimingManager {
  private callbacks: Map<string, TimedCallback> = new Map();
  private isPaused: boolean = false;
  private speed: 'slow' | 'normal' | 'fast' = 'normal';

  private getSpeedMultiplier(): number {
    switch (this.speed) {
      case 'slow': return 1.5;
      case 'normal': return 1.0;
      case 'fast': return 0.5;
      default: return 1.0;
    }
  }

  private getAdjustedDelay(delay: number): number {
    return delay * this.getSpeedMultiplier();
  }

  setTimeout(callback: () => void, delay: number, id?: string): string {
    const callbackId = id || `timeout_${Date.now()}_${Math.random()}`;
    
    const adjustedDelay = this.getAdjustedDelay(delay);
    
    const timedCallback: TimedCallback = {
      id: callbackId,
      callback,
      delay,
      startTime: Date.now(),
      remainingTime: adjustedDelay,
      timeoutId: null,
      isActive: true
    };

    if (this.isPaused) {
      // Store without executing
      this.callbacks.set(callbackId, timedCallback);
    } else {
      // Execute normally
      timedCallback.timeoutId = setTimeout(() => {
        this.callbacks.delete(callbackId);
        callback();
      }, adjustedDelay);
      this.callbacks.set(callbackId, timedCallback);
    }

    return callbackId;
  }

  clearTimeout(id: string): void {
    const callback = this.callbacks.get(id);
    if (callback) {
      if (callback.timeoutId) {
        clearTimeout(callback.timeoutId);
      }
      this.callbacks.delete(id);
    }
  }

  updateSettings(settings: TimingState): void {
    this.isPaused = settings.isPaused;
    this.speed = settings.speed;

    if (this.isPaused) {
      this.pauseAll();
    } else {
      this.resumeAll();
    }
  }

  private pauseAll(): void {
    const now = Date.now();
    
    this.callbacks.forEach((callback) => {
      if (callback.timeoutId && callback.isActive) {
        clearTimeout(callback.timeoutId);
        callback.timeoutId = null;
        
        // Calculate remaining time
        const elapsed = now - callback.startTime;
        const adjustedDelay = this.getAdjustedDelay(callback.delay);
        callback.remainingTime = Math.max(0, adjustedDelay - elapsed);
      }
    });
  }

  private resumeAll(): void {
    const now = Date.now();
    
    this.callbacks.forEach((callback) => {
      if (!callback.timeoutId && callback.isActive) {
        const adjustedRemainingTime = this.getAdjustedDelay(callback.remainingTime / this.getSpeedMultiplier());
        
        callback.startTime = now;
        callback.timeoutId = setTimeout(() => {
          this.callbacks.delete(callback.id);
          callback.callback();
        }, adjustedRemainingTime);
      }
    });
  }

  executeNext(): string | null {
    // Find the next callback to execute (shortest remaining time)
    let nextCallback: TimedCallback | null = null;
    let shortestTime = Infinity;

    Array.from(this.callbacks.values()).forEach((callback: TimedCallback) => {
      if (callback.isActive && callback.remainingTime < shortestTime) {
        nextCallback = callback;
        shortestTime = callback.remainingTime;
      }
    });

    if (nextCallback !== null) {
      const callbackId = nextCallback.id;
      const callbackFn = nextCallback.callback;
      this.callbacks.delete(callbackId);
      callbackFn();
      return callbackId;
    }

    return null;
  }

  clearAll(): void {
    this.callbacks.forEach((callback) => {
      if (callback.timeoutId) {
        clearTimeout(callback.timeoutId);
      }
    });
    this.callbacks.clear();
  }

  getActiveCallbacks(): TimedCallback[] {
    return Array.from(this.callbacks.values()).filter(cb => cb.isActive);
  }

  hasActiveCallbacks(): boolean {
    return this.getActiveCallbacks().length > 0;
  }
}

// Global timing manager instance
let globalTimingManager: TimingManager | null = null;

export function useTimingManager(timingSettings: TimingState) {
  const managerRef = useRef<TimingManager | null>(null);

  if (!managerRef.current) {
    managerRef.current = new TimingManager();
    globalTimingManager = managerRef.current;
  }

  useEffect(() => {
    if (managerRef.current) {
      managerRef.current.updateSettings(timingSettings);
    }
  }, [timingSettings]);

  const managedSetTimeout = useCallback((callback: () => void, delay: number, id?: string) => {
    if (managerRef.current) {
      return managerRef.current.setTimeout(callback, delay, id);
    }
    return '';
  }, []);

  const managedClearTimeout = useCallback((id: string) => {
    if (managerRef.current) {
      managerRef.current.clearTimeout(id);
    }
  }, []);

  const executeNext = useCallback(() => {
    if (managerRef.current) {
      return managerRef.current.executeNext();
    }
    return null;
  }, []);

  const clearAll = useCallback(() => {
    if (managerRef.current) {
      managerRef.current.clearAll();
    }
  }, []);

  const hasActiveCallbacks = useCallback(() => {
    return managerRef.current ? managerRef.current.hasActiveCallbacks() : false;
  }, []);

  return {
    setTimeout: managedSetTimeout,
    clearTimeout: managedClearTimeout,
    executeNext,
    clearAll,
    hasActiveCallbacks
  };
}

// Export the global timing manager for direct access if needed
export function getGlobalTimingManager(): TimingManager | null {
  return globalTimingManager;
} 