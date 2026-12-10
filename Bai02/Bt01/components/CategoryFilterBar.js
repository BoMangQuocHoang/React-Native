import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { CATEGORIES } from '../data/stories';
import { SHADOWS } from '../styles/theme';

const CategoryFilterBar = ({
  theme,
  searchText,
  onChangeSearch,
  linkText,
  onChangeLink,
  onOpenAddStory,
  onListenLink,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <View style={[styles.wrapper, { backgroundColor: theme.bg }]}>
      <View
        style={[
          styles.linkCard,
          SHADOWS.card,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <View
          style={[
            styles.linkInputRow,
            { backgroundColor: theme.bg, borderColor: theme.border },
          ]}
        >
          <Text style={styles.linkIcon}>🔗</Text>
          <TextInput
            style={[styles.linkInput, { color: theme.textSubtle }]}
            value={linkText}
            onChangeText={onChangeLink}
            placeholder="Dán link YouTube hoặc link chương truyện..."
            placeholderTextColor={theme.textMuted}
          />
          <TouchableOpacity
            style={[styles.goBtn, { backgroundColor: theme.surfaceAlt }]}
            onPress={onListenLink}
          >
            <Text style={styles.goBtnText}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[
              styles.addActionBtn,
              {
                backgroundColor: theme.accentSoft,
                borderColor: theme.accent,
              },
            ]}
            onPress={onOpenAddStory}
          >
            <Text style={[styles.addActionText, { color: theme.accent }]}>
              + Thêm truyện / YouTube
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.actionBtn,
              { backgroundColor: theme.bg, borderColor: theme.border },
            ]}
            onPress={onListenLink}
          >
            <Text style={[styles.actionBtnText, { color: theme.text }]}>
              🎧 Nghe nhanh
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.searchBox,
            { backgroundColor: theme.bg, borderColor: theme.border },
          ]}
        >
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            value={searchText}
            onChangeText={onChangeSearch}
            placeholder="Lọc nhanh theo tên truyện, tác giả, MC..."
            placeholderTextColor={theme.textMuted}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => onChangeSearch('')}>
              <Text style={[styles.clearBtn, { color: theme.textMuted }]}>
                ✕
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <TouchableOpacity
              key={category}
              style={[
                styles.chip,
                {
                  backgroundColor: active ? theme.accent : theme.surface,
                  borderColor: active ? theme.accentBorder : theme.border,
                },
              ]}
              onPress={() => onSelectCategory(category)}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: active ? '#0f172a' : theme.textMuted },
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default CategoryFilterBar;

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 10,
  },
  linkCard: {
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
  },
  linkInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 40,
    borderWidth: 1,
  },
  linkIcon: {
    fontSize: 13,
    marginRight: 8,
  },
  linkInput: {
    flex: 1,
    fontSize: 12.5,
  },
  goBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goBtnText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
    marginTop: -2,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 9,
  },
  addActionBtn: {
    flex: 1.25,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  addActionText: {
    fontSize: 12,
    fontWeight: '800',
  },
  actionBtn: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 36,
    marginTop: 8,
    borderWidth: 1,
  },
  searchIcon: {
    fontSize: 12,
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: 12.5,
  },
  clearBtn: {
    fontSize: 13,
    fontWeight: '700',
    paddingLeft: 8,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    paddingTop: 10,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6.5,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '800',
  },
});
