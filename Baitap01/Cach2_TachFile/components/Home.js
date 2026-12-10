import React, { Component } from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';
import Header from './Header';
import Main from './Main';
import Footer from './Footer';

class Home extends Component {
  render() {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#3730a3" />
        <Header />
        <Main />
        <Footer />
      </View>
    );
  }
}

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
});
