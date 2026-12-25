import { createContext, ReactNode, useContext, useState } from 'react';
import { Plant } from '@/types';

// Temporary plants, to see the list before the form exists
const SAMPLE_PLANTS: Plant[] = [
  {
    id: '1',
    name: 'Basil',
    place: 'Kitchen',
    everyDays: 2,
    lastWatered: new Date(2026, 11, 1).getTime(), // 1 December: needs water
  },
  {
    id: '2',
    name: 'Cactus',
    place: 'Bedroom window',
    everyDays: 14,
    lastWatered: Date.now(), // just watered
  },
];

// What the form gives us: the id and the date are added by addPlant
type NewPlant = Omit<Plant, 'id' | 'lastWatered'>;

type PlantsContextValue = {
  plants: Plant[];
  addPlant: (data: NewPlant) => void;
  removePlant: (id: string) => void;
  waterPlant: (id: string) => void;
};

const PlantsContext = createContext<PlantsContextValue | null>(null);

export function PlantsProvider({ children }: { children: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>(SAMPLE_PLANTS);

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
      value={{ plants, addPlant, removePlant, waterPlant }}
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
