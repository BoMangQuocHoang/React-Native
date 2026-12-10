import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Main = () => {
  return (
    <View style={styles.main}>
      <View style={styles.card}>
        <Text style={styles.mainTitle}>MAIN</Text>
        <Text style={styles.mainText}>
          Xin chào! Đây là phần nội dung chính (Main) được tách thành tập tin
          riêng và kết hợp trong Home và App.js.
        </Text>
        <Text style={styles.studentText}>
          Sinh viên: Bo Mang Quốc Hoàng · Lớp CĐ-CNTT18B
        </Text>
      </View>
    </View>
  );
};

export default Main;

const styles = StyleSheet.create({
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
});
