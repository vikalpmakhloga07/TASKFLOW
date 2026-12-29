import { useEffect, useState } from "react";

/**
 * useState that is persisted to localStorage under `key`.
 * Accepts either a new value or an updater function, just like useState.
 */
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const storedValue = localStorage.getItem(key);
      return storedValue !== null ? (JSON.parse(storedValue) as T) : initialValue;
    } catch {
      // Corrupt JSON or storage unavailable: fall back to the default.
      return initialValue;
    }
  });

  // Save after every change. Doing it in an effect (instead of inside the
  // setter) means we always save the *resolved* state, even when callers
  // pass an updater function like setTasks(prev => [...prev, task]).
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Failed to save to localStorage:", error);
    }
  }, [key, value]);

  return [value, setValue] as const;
}

export default useLocalStorage;
