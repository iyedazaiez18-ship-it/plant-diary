export type Plant = {
  id: string;
  name: string;
  place: string;
  everyDays: number;
  lastWatered: number; // a date in milliseconds, from Date.now()
  photoUri?: string;
};

const ONE_DAY = 24 * 60 * 60 * 1000; // one day in milliseconds

export function needsWater(plant: Plant, now: number) {
  return now - plant.lastWatered > plant.everyDays * ONE_DAY;
}
