import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

const TextInputComponent = () => {
  const [inputText, setInputText] = useState<string>('');

  console.log(inputText);

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Text Input Component</Text>
      <TextInput
        style={styles.input}
        placeholder="Type Something here..."
        value={inputText}
        onChangeText={setInputText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    marginBottom: 20,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 20,
    textDecorationLine: 'underline',
  },
  input: {
    height: 50,
    borderColor: '#000',
    borderWidth: 2,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
});

export default TextInputComponent;
