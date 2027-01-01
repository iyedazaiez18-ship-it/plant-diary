# Plant Diary

Plant Diary helps students who forget to water the plants in their room. It keeps a photo of each plant, its place and the date of its last watering, and shows which plants need water today.

Final project of the Mobile Development module, EPI Digital School, 2026-2027.
Made by **Iyed Azaiez** (working alone) with Expo, React Native and TypeScript.

| My plants | Add a plant | Plant page (dark mode) |
| --- | --- | --- |
| <img src="docs/my-plants.jpg" width="240" alt="List of three plants, the basil needs water"> | <img src="docs/add-a-plant.jpg" width="240" alt="Form with the name, place, number of days and photo"> | <img src="docs/plant-page-dark.jpg" width="240" alt="Details of the basil with the three buttons, in dark mode"> |

## Video demonstration

The link to the video will be added here.

## Features

**My plants**
- List of the plants with their photo, name and place
- "Needs water" label when it is time to water a plant
- Plants that need water come first
- Message when the list is empty

**Add a plant**
- Name, place and number of days between two waterings
- Photo taken with the camera or chosen from the gallery
- Clear message if the name or the place is empty, or if the number of days is not valid
- Message if the camera permission is refused, and the application continues to work

**Plant page**
- Photo and all the details of the plant
- "Watered today" button that saves the date of the day
- "Share" button
- "Remove" button with a confirmation

**Everywhere**
- The plants and their photos are still there after the application is closed
- Loading message at start
- Light and dark mode: the application follows the phone, or the choice made with the button

## Installation

You need:
- [Node.js](https://nodejs.org) 22.13 or newer
- An Android phone with the [Expo Go](https://expo.dev/go) application (SDK 58), or an Android emulator

```bash
git clone https://github.com/iyedazaiez18-ship-it/plant-diary.git
cd plant-diary
npm install
npx expo start
```

Then scan the QR code with Expo Go, with the phone and the computer on the same Wi-Fi. With an emulator, press `a` in the terminal.

## Organisation of the code

| File | Role |
| --- | --- |
| `src/app/_layout.tsx` | Navigation between the three screens |
| `src/app/index.tsx` | My plants |
| `src/app/add.tsx` | Form and camera |
| `src/app/plant/[id].tsx` | Page of one plant (dynamic screen) |
| `src/context/PlantsContext.tsx` | Shared plants, actions (add, remove, water), loading and saving with AsyncStorage |
| `src/components/` | Plant card, buttons and "Needs water" label |
| `src/hooks/` | Colors of the light and dark modes, current time |
| `src/types.ts` | Type of a plant and watering rule |
