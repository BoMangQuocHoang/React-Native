import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Header = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>HEADER</Text>
      <Text style={styles.headerSub}>Bài tập 1 · Làm quen React Native</Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#3730a3',
    paddingTop: 44,
    paddingBottom: 18,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 1,
  },
  headerSub: {
    color: '#c7d2fe',
    fontSize: 12,
    marginTop: 4,
  },
});
