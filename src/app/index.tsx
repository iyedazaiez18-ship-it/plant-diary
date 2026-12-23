import { StyleSheet, Text, View } from 'react-native';

export default function MyPlantsScreen() {
  return (
    <View style={styles.screen}>
      <Text>Welcome to Plant Diary</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
