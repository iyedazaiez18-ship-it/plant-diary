import { useColorScheme } from 'react-native';

const light = {
  background: '#f3f7f2',
  card: '#ffffff',
  text: '#1b1f1a',
  softText: '#5f6b5d',
  border: '#c5d3c2',
  leaf: '#dcebd9',
  primary: '#2e7d32',
  onPrimary: '#ffffff',
  water: '#1565c0',
  waterBackground: '#e3f0fb',
  danger: '#c62828',
};

const dark = {
  background: '#121712',
  card: '#1e261e',
  text: '#eaf1e8',
  softText: '#a3b0a0',
  border: '#3a473a',
  leaf: '#2a3a2a',
  primary: '#81c784',
  onPrimary: '#10210f',
  water: '#90caf9',
  waterBackground: '#1c3144',
  danger: '#ef9a9a',
};

// Gives the colors of the current mode: the one chosen with the button, or the
// one of the phone settings
export function useColors() {
  return useColorScheme() === 'dark' ? dark : light;
}
