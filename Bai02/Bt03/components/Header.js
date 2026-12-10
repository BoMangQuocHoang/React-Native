import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { CATEGORIES } from '../data/products';
import { COLORS, SHADOWS } from '../styles/theme';

const Header = ({
  searchText,
  onChangeSearch,
  selectedCategory,
  onSelectCategory,
  layoutMode,
  onToggleLayout,
  cartCount,
  onOpenCart,
}) => {
  return (
    <View style={styles.wrapper}>
      {/* Thanh thương hiệu & Giỏ hàng */}
      <View style={styles.topBar}>
        <View style={styles.brandRow}>
          <View style={styles.logoBox}>
            <Text style={styles.logoText}>☕</Text>
          </View>
          <View>
            <View style={styles.titleLine}>
              <Text style={styles.brand}>Kafé Atelier</Text>
              <View style={styles.appBadge}>
                <Text style={styles.appBadgeText}>ProductApp</Text>
              </View>
            </View>
            <Text style={styles.subText}>
              Specialty Coffee & Tea · Bo Mang Quốc Hoàng
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.cartBtn, SHADOWS.card]}
          onPress={onOpenCart}
          activeOpacity={0.85}
        >
          <Text style={styles.cartIcon}>🛒</Text>
          {cartCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Ô tìm kiếm & nút đổi bố cục Danh sách / Lưới */}
      <View style={styles.searchRow}>
        <View style={[styles.searchBox, SHADOWS.card]}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            value={searchText}
            onChangeText={onChangeSearch}
            placeholder="Tìm đồ uống, nguyên liệu..."
            placeholderTextColor={COLORS.inkMuted}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => onChangeSearch('')}>
              <Text style={styles.clearBtn}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          style={[styles.layoutBtn, SHADOWS.card]}
          onPress={onToggleLayout}
        >
          <Text style={styles.layoutText}>
            {layoutMode === 'grid' ? '☰' : '⊞'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bộ lọc danh mục */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.catRow}
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.catChip, active && styles.catChipActive]}
              onPress={() => onSelectCategory(cat)}
            >
              <Text style={[styles.catText, active && styles.catTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: COLORS.canvas,
    paddingTop: 42,
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  logoBox: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: COLORS.espresso,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 19,
  },
  titleLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brand: {
    color: COLORS.ink,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: -0.3,
  },
  appBadge: {
    backgroundColor: COLORS.terracottaSoft,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.terracotta,
  },
  appBadgeText: {
    color: COLORS.terracotta,
    fontSize: 9.5,
    fontWeight: '800',
  },
  subText: {
    color: COLORS.inkMuted,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  cartBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  cartIcon: {
    fontSize: 18,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },
  searchRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 42,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: COLORS.ink,
    fontSize: 13.5,
  },
  clearBtn: {
    color: COLORS.inkMuted,
    fontSize: 14,
    fontWeight: '700',
    paddingLeft: 8,
  },
  layoutBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.espresso,
    alignItems: 'center',
    justifyContent: 'center',
  },
  layoutText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  catRow: {
    gap: 8,
    paddingTop: 12,
  },
  catChip: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  catChipActive: {
    backgroundColor: COLORS.espresso,
    borderColor: COLORS.espresso,
  },
  catText: {
    color: COLORS.inkSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  catTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
});
