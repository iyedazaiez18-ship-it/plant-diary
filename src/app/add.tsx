import { StyleSheet, Text, View } from 'react-native';

export default function AddPlantScreen() {
  return (
    <View style={styles.screen}>
      <Text>The form will be here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f3f7f2',
  },
});
