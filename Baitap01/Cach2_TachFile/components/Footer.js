import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Footer = () => {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>FOOTER · © 2026 React Native</Text>
    </View>
  );
};

export default Footer;

const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#1e293b',
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  footerText: {
    color: '#cbd5e1',
    fontSize: 12.5,
    fontWeight: '600',
  },
});
