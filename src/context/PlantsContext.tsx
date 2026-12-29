import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import { Alert } from 'react-native';
import { Plant } from '@/types';

// The name under which the plants are saved on the phone
const STORAGE_KEY = 'plants';

type Status = 'loading' | 'ready' | 'error';

// What the form gives us: the id and the date are added by addPlant
type NewPlant = Omit<Plant, 'id' | 'lastWatered'>;

type PlantsContextValue = {
  plants: Plant[];
  status: Status;
  addPlant: (data: NewPlant) => void;
  removePlant: (id: string) => void;
  waterPlant: (id: string) => void;
};

const PlantsContext = createContext<PlantsContextValue | null>(null);

export function PlantsProvider({ children }: { children: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [status, setStatus] = useState<Status>('loading');

  // 1. Load the saved plants once, when the app starts
  useEffect(() => {
    async function load() {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        // json is null the first time, when nothing has been saved yet
        if (json !== null) {
          setPlants(JSON.parse(json));
        }
        setStatus('ready');
      } catch {
        setStatus('error');
      }
    }
    load();
  }, []);

  // 2. Save the plants each time they change, but never before the loading is
  // finished: the empty list of the start would erase the saved plants
  useEffect(() => {
    if (status === 'ready') {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(plants)).catch(() =>
        Alert.alert('Your plants could not be saved.'),
      );
    }
  }, [plants, status]);

  function addPlant(data: NewPlant) {
    const now = Date.now();
    const newPlant: Plant = { ...data, id: now.toString(), lastWatered: now };
    // A new array, not push: React sees the change and updates the screens
    setPlants((current) => [newPlant, ...current]);
  }

  function removePlant(id: string) {
    setPlants((current) => current.filter((plant) => plant.id !== id));
  }

  function waterPlant(id: string) {
    setPlants((current) =>
      current.map((plant) =>
        plant.id === id ? { ...plant, lastWatered: Date.now() } : plant,
      ),
    );
  }

  return (
    <PlantsContext.Provider
      value={{ plants, status, addPlant, removePlant, waterPlant }}
    >
      {children}
    </PlantsContext.Provider>
  );
}

export function usePlants() {
  const context = useContext(PlantsContext);
  if (!context) {
    throw new Error('usePlants must be used inside PlantsProvider');
  }
  return context;
}
