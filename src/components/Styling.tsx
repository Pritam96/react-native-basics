import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Styling = () => {
  return (
    <View style={styles.container}>
      <View
        style={{
          backgroundColor: 'skyblue',
          padding: 10,
          borderRadius: 5,
          marginBottom: 15,
        }}
      >
        <Text
          style={{
            color: '#fff',
            fontSize: 15,
            fontWeight: 'bold',
          }}
        >
          Inline Styling Example
        </Text>

        {/* Combine multiple Inline Styles */}
        <View
          style={[
            styles.combinedStyle,
            { borderBlockColor: 'red', borderWidth: 2 },
          ]}
        >
          <Text
            style={{
              color: '#000',
              fontSize: 15,
              fontWeight: 'bold',
            }}
          >
            Combined Styling Example
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  combinedStyle: {
    backgroundColor: 'lightyellow',
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
  },
});

export default Styling;
