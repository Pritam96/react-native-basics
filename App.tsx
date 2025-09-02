import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Basics from './src/components/Basics';
import TextInputComponent from './src/components/TextInput';
import ScrollViewComponent from './src/components/ScrollViewComponent';
import Styling from './src/components/Styling';
import FlexLayout from './src/components/FlexLayout';
import TouchableComponents from './src/components/Touchable';

function App() {
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.contentStyle}
        nestedScrollEnabled={true} // for enabling nested ScrollView for Parent ScrollView
      >
        <Basics />
        <TextInputComponent />
        <ScrollViewComponent />
        <Styling />
        <FlexLayout />
        <TouchableComponents />
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#f0f0f0',
  },
  contentStyle: {
    padding: 20,
  },
});

export default App;
