import React, { useMemo, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import CartBadge from '../components/CartBadge';
import ProductCard from '../components/ProductCard';
import {
  CATEGORIES,
  HERO_BANNER,
  PRODUCTS,
  USER_AVATAR,
} from '../data/productsData';
import { addToCart, selectCartTotals } from '../store/cartSlice';
import { COLORS, SHADOWS, formatCurrency } from '../styles/theme';

export default function ProductListScreen({ navigation }) {
  const dispatch = useDispatch();
  const totals = useSelector(selectCartTotals);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [toastText, setToastText] = useState('');

  const toastAnim = useRef(new Animated.Value(0)).current;
  const toastTimer = useRef(null);

  const filteredProducts = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const matchCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchSearch =
        !keyword ||
        item.name.toLowerCase().includes(keyword) ||
        item.brand.toLowerCase().includes(keyword) ||
        item.shortTag.toLowerCase().includes(keyword);
      return matchCategory && matchSearch;
    });
  }, [searchQuery, selectedCategory]);

  const showToast = (message) => {
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }
    setToastText(message);
    toastAnim.setValue(0);
    Animated.spring(toastAnim, {
      toValue: 1,
      friction: 7,
      tension: 100,
      useNativeDriver: true,
    }).start();

    toastTimer.current = setTimeout(() => {
      Animated.timing(toastAnim, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }).start(() => setToastText(''));
    }, 1800);
  };

  const handleQuickAdd = (product) => {
    dispatch(addToCart({ product, quantity: 1 }));
    showToast(`Đã thêm "${product.name}" vào giỏ`);
  };

  const renderHeader = () => (
    <View style={styles.headerBlock}>
      {/* Top Studio Bar */}
      <View style={styles.topBar}>
        <View style={styles.brandRow}>
          <Image source={USER_AVATAR} style={styles.avatar} />
          <View>
            <Text style={styles.eyebrow}>AETHER STUDIO · SHOPPINGAPP</Text>
            <Text style={styles.headerTitle}>Bộ sưu tập 2026</Text>
            <Text style={styles.studentMeta}>
              Bo Mang Quốc Hoàng · CD-CNTT18B13
            </Text>
          </View>
        </View>
        <CartBadge onPress={() => navigation.navigate('Cart')} />
      </View>

      {/* Editorial Hero Banner */}
      <Pressable
        onPress={() =>
          navigation.navigate('ProductDetail', { productId: PRODUCTS[0].id })
        }
        style={[styles.heroCard, SHADOWS.hero]}
      >
        <Image source={HERO_BANNER} style={styles.heroImage} resizeMode="cover" />
        <View style={styles.heroOverlay}>
          <View style={styles.heroBadgeRow}>
            <View style={styles.heroPill}>
              <Ionicons name="sparkles" size={11} color={COLORS.white} />
              <Text style={styles.heroPillText}>CURATED DROP · REDUX STORE</Text>
            </View>
            <View style={styles.promoTag}>
              <Text style={styles.promoTagText}>MÃ: AETHER10 (-10%)</Text>
            </View>
          </View>

          <Text style={styles.heroTitle}>
            Thiết bị công nghệ & phong cách tối giản
          </Text>
          <Text style={styles.heroSub}>
            10 sản phẩm tuyển chọn · Freeship đơn từ 2.000.000 ₫
          </Text>
        </View>
      </Pressable>

      {/* Search Bar */}
      <View style={[styles.searchBox, SHADOWS.card]}>
        <Ionicons name="search-outline" size={18} color={COLORS.inkMuted} />
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Tìm tai nghe, bàn phím, đồng hồ, máy ảnh..."
          placeholderTextColor={COLORS.inkMuted}
          style={styles.searchInput}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={18} color={COLORS.inkMuted} />
          </Pressable>
        )}
      </View>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesScroll}
      >
        {CATEGORIES.map((cat) => {
          const active = cat.id === selectedCategory;
          return (
            <Pressable
              key={cat.id}
              onPress={() => setSelectedCategory(cat.id)}
              style={[
                styles.catChip,
                active ? styles.catChipActive : styles.catChipDefault,
              ]}
            >
              <Ionicons
                name={cat.icon}
                size={14}
                color={active ? COLORS.white : COLORS.inkSecondary}
              />
              <Text
                style={[
                  styles.catChipText,
                  active && styles.catChipTextActive,
                ]}
              >
                {cat.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Section Title */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Sản phẩm nổi bật</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countBadgeText}>
            {filteredProducts.length} sản phẩm
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        ListHeaderComponent={renderHeader}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={[
          styles.listContent,
          totals.totalQuantity > 0 && { paddingBottom: 104 },
        ]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.gridItem}>
            <ProductCard
              product={item}
              onPress={() =>
                navigation.navigate('ProductDetail', { productId: item.id })
              }
              onQuickAdd={handleQuickAdd}
            />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptySearch}>
            <Ionicons name="search" size={32} color={COLORS.inkMuted} />
            <Text style={styles.emptySearchTitle}>
              Không tìm thấy sản phẩm phù hợp
            </Text>
            <Text style={styles.emptySearchSub}>
              Thử từ khóa khác hoặc chọn danh mục "Tất cả".
            </Text>
          </View>
        }
      />

      {/* Quick Toast Notification */}
      {!!toastText && (
        <Animated.View
          style={[
            styles.toast,
            SHADOWS.elevated,
            {
              opacity: toastAnim,
              transform: [
                {
                  translateY: toastAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-16, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Ionicons name="checkmark-circle" size={18} color={COLORS.emerald} />
          <Text style={styles.toastText} numberOfLines={1}>
            {toastText}
          </Text>
        </Animated.View>
      )}

      {/* Sticky Floating Redux Cart Bar */}
      {totals.totalQuantity > 0 && (
        <Pressable
          onPress={() => navigation.navigate('Cart')}
          style={({ pressed }) => [
            styles.floatingCartBar,
            SHADOWS.floating,
            pressed && { transform: [{ scale: 0.985 }] },
          ]}
        >
          <View style={styles.floatingLeft}>
            <View style={styles.floatingQtyPill}>
              <Text style={styles.floatingQtyText}>{totals.totalQuantity}</Text>
            </View>
            <View>
              <Text style={styles.floatingTitle}>Xem giỏ hàng Redux</Text>
              <Text style={styles.floatingSub}>
                Tạm tính: {formatCurrency(totals.grandTotal)}
              </Text>
            </View>
          </View>
          <View style={styles.floatingCta}>
            <Text style={styles.floatingCtaText}>Giỏ hàng</Text>
            <Ionicons name="arrow-forward" size={15} color={COLORS.white} />
          </View>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 28,
  },
  headerBlock: {
    paddingTop: 10,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.9,
    color: COLORS.copper,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.ink,
    lineHeight: 24,
  },
  studentMeta: {
    fontSize: 11,
    color: COLORS.inkSecondary,
    fontWeight: '500',
  },
  heroCard: {
    height: 168,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceDark,
    marginBottom: 14,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    opacity: 0.72,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(17, 19, 24, 0.45)',
    padding: 16,
    justifyContent: 'space-between',
  },
  heroBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
  },
  heroPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.28)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  heroPillText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  promoTag: {
    backgroundColor: COLORS.copper,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  promoTagText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
  },
  heroTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 23,
    marginTop: 8,
  },
  heroSub: {
    color: 'rgba(255, 255, 255, 0.86)',
    fontSize: 12,
    fontWeight: '500',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    height: 46,
    gap: 10,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: COLORS.ink,
    fontWeight: '500',
  },
  categoriesScroll: {
    gap: 8,
    paddingBottom: 14,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  catChipDefault: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
  },
  catChipActive: {
    backgroundColor: COLORS.obsidian,
    borderColor: COLORS.obsidian,
  },
  catChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  catChipTextActive: {
    color: COLORS.white,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.ink,
  },
  countBadge: {
    backgroundColor: COLORS.surfaceSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  countBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  gridRow: {
    gap: 12,
    marginBottom: 12,
  },
  gridItem: {
    flex: 1,
  },
  emptySearch: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    gap: 8,
  },
  emptySearchTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.ink,
  },
  emptySearchSub: {
    fontSize: 13,
    color: COLORS.inkSecondary,
  },
  toast: {
    position: 'absolute',
    top: 14,
    left: 18,
    right: 18,
    backgroundColor: COLORS.obsidian,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  toastText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
  },
  floatingCartBar: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
    backgroundColor: COLORS.obsidian,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  floatingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  floatingQtyPill: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: COLORS.copper,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingQtyText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '800',
  },
  floatingTitle: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
  },
  floatingSub: {
    color: 'rgba(255, 255, 255, 0.78)',
    fontSize: 11,
    fontWeight: '600',
  },
  floatingCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 11,
  },
  floatingCtaText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
});
