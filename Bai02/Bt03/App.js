import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartModal from './components/CartModal';
import { PRODUCTS, formatPrice } from './data/products';
import { COLORS, SHADOWS } from './styles/theme';

export default function App() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [layoutMode, setLayoutMode] = useState('list');
  const [cart, setCart] = useState({ p1: 1 });
  const [favoriteIds, setFavoriteIds] = useState(['p1', 'p2']);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartVisible, setCartVisible] = useState(false);

  const filteredProducts = useMemo(() => {
    const kw = searchText.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat =
        selectedCategory === 'Tất cả' || p.category === selectedCategory;
      const matchKw =
        !kw ||
        p.name.toLowerCase().includes(kw) ||
        p.description.toLowerCase().includes(kw);
      return matchCat && matchKw;
    });
  }, [searchText, selectedCategory]);

  const cartSummary = useMemo(() => {
    const items = [];
    let count = 0;
    let total = 0;

    PRODUCTS.forEach((p) => {
      const qty = cart[p.id] || 0;
      if (qty > 0) {
        items.push({ product: p, quantity: qty });
        count += qty;
        total += p.price * qty;
      }
    });

    return { items, count, total };
  }, [cart]);

  const handleAddToCart = (product) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1,
    }));
  };

  const handleDecreaseCart = (productId) => {
    setCart((prev) => {
      const next = (prev[productId] || 0) - 1;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: next };
    });
  };

  const handleToggleFavorite = (productId) => {
    setFavoriteIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />

      <Header
        searchText={searchText}
        onChangeSearch={setSearchText}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        layoutMode={layoutMode}
        onToggleLayout={() =>
          setLayoutMode((prev) => (prev === 'list' ? 'grid' : 'list'))
        }
        cartCount={cartSummary.count}
        onOpenCart={() => setCartVisible(true)}
      />

      {/* Kết xuất danh sách sản phẩm tái sử dụng bằng FlatList */}
      <FlatList
        key={layoutMode}
        data={filteredProducts}
        numColumns={layoutMode === 'grid' ? 2 : 1}
        columnWrapperStyle={
          layoutMode === 'grid' ? styles.gridRow : undefined
        }
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.promoBanner}>
            <View style={{ flex: 1 }}>
              <Text style={styles.promoTag}>MENU ĐỒ UỐNG THỦ CÔNG</Text>
              <Text style={styles.promoTitle}>
                {filteredProducts.length} sản phẩm đang phục vụ
              </Text>
            </View>
            <Text style={styles.promoHint}>
              {layoutMode === 'grid' ? 'Lưới 2 cột' : 'Danh sách'}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            layout={layoutMode}
            quantity={cart[item.id] || 0}
            isFavorite={favoriteIds.includes(item.id)}
            onPress={setSelectedProduct}
            onAddToCart={handleAddToCart}
            onDecreaseCart={handleDecreaseCart}
            onToggleFavorite={handleToggleFavorite}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>
              Không tìm thấy thức uống phù hợp.
            </Text>
          </View>
        }
      />

      {/* Thanh tóm tắt giỏ hàng nổi phía dưới */}
      {cartSummary.count > 0 && (
        <View style={styles.cartBarOuter}>
          <TouchableOpacity
            style={[styles.cartBar, SHADOWS.floating]}
            activeOpacity={0.9}
            onPress={() => setCartVisible(true)}
          >
            <View style={styles.cartCountPill}>
              <Text style={styles.cartCountText}>{cartSummary.count}</Text>
            </View>
            <Text style={styles.cartBarLabel}>Xem giỏ hàng</Text>
            <Text style={styles.cartBarTotal}>
              {formatPrice(cartSummary.total)}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <ProductDetailModal
        visible={Boolean(selectedProduct)}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddWithOption={handleAddToCart}
      />

      <CartModal
        visible={cartVisible}
        items={cartSummary.items}
        totalPrice={cartSummary.total}
        onClose={() => setCartVisible(false)}
        onIncrease={handleAddToCart}
        onDecrease={handleDecreaseCart}
        onClearCart={() => setCart({})}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 92,
  },
  gridRow: {
    gap: 10,
  },
  promoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.espresso,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 12,
  },
  promoTag: {
    color: '#FDE68A',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  promoTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    marginTop: 2,
  },
  promoHint: {
    color: COLORS.terracottaSoft,
    fontSize: 11,
    fontWeight: '700',
  },
  emptyBox: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.inkMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  cartBarOuter: {
    position: 'absolute',
    bottom: 14,
    left: 16,
    right: 16,
  },
  cartBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.espresso,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  cartCountPill: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartCountText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },
  cartBarLabel: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  cartBarTotal: {
    color: '#FDE68A',
    fontSize: 15,
    fontWeight: '900',
  },
});
