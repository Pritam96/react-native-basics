import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from 'react-native';

const TouchableComponents = () => {
  const [opacityCount, setOpacityCount] = useState<number>(0);
  const [highlightCount, sethighlightCount] = useState<number>(0);

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Touchable Components</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setOpacityCount(prev => prev + 1)}
      >
        <Text style={styles.buttonText}>Touchable Opacity: {opacityCount}</Text>
      </TouchableOpacity>

      <TouchableHighlight
        underlayColor={'red'}
        style={styles.button}
        onPress={() => sethighlightCount(prev => prev + 1)}
      >
        <Text style={styles.buttonText}>Touchable Opacity: {opacityCount}</Text>
      </TouchableHighlight>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 20,
    textDecorationLine: 'underline',
  },
  button: {
    backgroundColor: 'blue',
    padding: 15,
    borderRadius: 5,
    marginBottom: 20,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default TouchableComponents;
