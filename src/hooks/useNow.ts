import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

// Gives the current time, and updates it each time the app is opened again.
// Without it, "Needs water" would stay old if the app slept for some days.
export function useNow() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        setNow(Date.now());
      }
    });
    return () => subscription.remove();
  }, []);

  return now;
}
