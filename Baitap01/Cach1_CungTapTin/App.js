import React, { Component } from 'react';
import { StyleSheet, Text, View, StatusBar } from 'react-native';

const Header = () => (
  <View style={styles.header}>
    <Text style={styles.headerTitle}>HEADER</Text>
    <Text style={styles.headerSub}>Bài tập 1 · Làm quen React Native</Text>
  </View>
);

const Main = () => (
  <View style={styles.main}>
    <View style={styles.card}>
      <Text style={styles.mainTitle}>MAIN</Text>
      <Text style={styles.mainText}>
        Xin chào! Đây là phần nội dung chính (Main) kết hợp các component
        Header, Main, Footer trong cùng tập tin App.js.
      </Text>
      <Text style={styles.studentText}>
        Sinh viên: Bo Mang Quốc Hoàng · Lớp CĐ-CNTT18B
      </Text>
    </View>
  </View>
);

const Footer = () => (
  <View style={styles.footer}>
    <Text style={styles.footerText}>FOOTER · © 2026 React Native</Text>
  </View>
);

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
  main: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  mainTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#3730a3',
    marginBottom: 10,
  },
  mainText: {
    fontSize: 14.5,
    lineHeight: 22,
    color: '#334155',
    marginBottom: 12,
  },
  studentText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4f46e5',
  },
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
