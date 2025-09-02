import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

function ScrollViewComponent() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>ScrollView Component</Text>

      <ScrollView
        style={styles.scrollViewStyle}
        contentContainerStyle={styles.scrollViewContent}
        nestedScrollEnabled={true} // for enabling nested ScrollView for Child ScrollView
        showsVerticalScrollIndicator={true} // for enabling nested ScrollView for Child ScrollView
      >
        {Array.from({ length: 20 }).map((_, index) => (
          <View style={styles.box} key={index}>
            <Text style={styles.boxText}>Hello World: {index + 1}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 20,
    textDecorationLine: 'underline',
  },
  scrollViewStyle: {
    height: 200,
    backgroundColor: '#f0f0f0',
    borderColor: 'blue',
    borderWidth: 2,
  },
  scrollViewContent: {
    padding: 20,
  },
  box: {
    height: 40,
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#3498db',
  },
  boxText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default ScrollViewComponent;
