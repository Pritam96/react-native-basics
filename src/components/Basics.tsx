import React from 'react';
import { useState } from 'react';
import { Button, Image, StyleSheet, Text, View } from 'react-native';

const Basics = () => {
  const [count, setCount] = useState<number>(0);
  return (
    <View style={styles.container}>
      {/* View Component */}
      <View style={styles.boxContainer}>
        <View style={styles.redBox} />
        <View style={styles.greenBox} />
        <View style={styles.blueBox} />
      </View>

      {/* Text Component */}
      <Text style={styles.myFirstText}>This is an Text component</Text>
      <Text style={styles.nestedText}>
        This is an <Text style={styles.boldText}>nested</Text> text
      </Text>

      {/* Image Component */}
      {/* Online uri */}
      <Image
        style={styles.image}
        source={{
          uri: 'https://images.pexels.com/photos/33522451/pexels-photo-33522451.jpeg',
        }}
      />
      {/* Local assets */}
      <Image style={styles.image} source={require('../../assets/chalk.jpg')} />
      <Image style={styles.image} source={require('../../assets/chalk.jpg')} />
      <Image style={styles.image} source={require('../../assets/chalk.jpg')} />
      <Image style={styles.image} source={require('../../assets/chalk.jpg')} />

      {/* Button component */}
      <Button
        title="Click ME"
        color={'red'}
        disabled={false}
        // can not use style property
        onPress={() => setCount(prev => prev + 1)}
      />
      <Text style={styles.countText}>Count is: {count}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    marginBottom: 20,
  },
  boxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  redBox: {
    width: 50,
    height: 50,
    backgroundColor: 'red',
  },
  greenBox: {
    width: 50,
    height: 50,
    backgroundColor: 'green',
  },
  blueBox: {
    width: 50,
    height: 50,
    backgroundColor: 'blue',
  },
  myFirstText: {
    fontSize: 28,
    // color: 'white',
  },
  nestedText: {
    color: 'dark',
    fontSize: 20,
  },
  boldText: {
    fontWeight: 'bold',
    color: 'red',
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  countText: {
    fontSize: 30,
    fontWeight: 'bold',
    // color: 'white',
  },
});

export default Basics;
