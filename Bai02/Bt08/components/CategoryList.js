import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../styles/theme';

const CategoryList = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <View style={styles.wrapper}>
      <FlatList
        data={categories}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const filterKey = item.id === 'all' ? 'Tất cả' : item.id;
          const isActive = selectedCategory === filterKey;

          return (
            <Pressable
              onPress={() => onSelectCategory && onSelectCategory(filterKey)}
              style={({ pressed }) => [
                styles.chip,
                !isActive && SHADOWS.card,
                isActive && styles.chipActive,
                pressed && styles.chipPressed,
              ]}
            >
              <Ionicons
                name={item.icon}
                size={15}
                color={isActive ? '#FFFFFF' : COLORS.primary}
                style={styles.icon}
              />
              <Text style={[styles.label, isActive && styles.labelActive]}>
                {item.label}
              </Text>
            </Pressable>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingVertical: 4,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginRight: 10,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 4,
  },
  chipPressed: {
    transform: [{ scale: 0.96 }],
  },
  icon: {
    marginRight: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  labelActive: {
    color: '#FFFFFF',
  },
});

export default CategoryList;
