# BÀI TẬP 3: THIẾT KẾ DANH SÁCH SẢN PHẨM CÓ THỂ TÁI SỬ DỤNG — `ProductApp`

- **Sinh viên thực hiện:** Bo Mang Quốc Hoàng (`CD-CNTT18B13`)
- **Lớp:** CĐ-CNTT18B
- **Môn học:** Lập trình Di động với React Native — Bài 2: Xây dựng giao diện ứng dụng với React Native
- **Tên bài nộp trên Expo Snack:** `ProductApp`
- **Link ứng dụng Expo (`ProductApp`):** https://snack.expo.dev/@quochoang/productapp
- **Cấu trúc GitHub:** `React-Native` → `Bai02` → `Bt03`

---

## 1. Tổng quan giao diện `ProductApp` (Kafé Atelier)

Ứng dụng bán đồ uống thủ công **Kafé Atelier (`ProductApp`)** hiển thị **7 sản phẩm** (`>= 6` theo yêu cầu) với đầy đủ **tên, hình ảnh, giá, mô tả** và sử dụng component **`ProductCard`** tái sử dụng kết xuất qua **`FlatList`**:

- **7 sản phẩm đồ uống:** *Espresso Tonic Cam Thảo*, *Matcha Uji Kem Muối*, *Cold Brew Ủ Lạnh 18 Giờ*, *Caramel Macchiato Nướng*, *Trà Ô Long Đào Hạnh Nhân*, *Bạc Xỉu Hạt Dẻ Cười*, *Cacao Bỉ Nóng Socola 70%*.
- **Tái sử dụng `ProductCard` qua `props`:** Nhận `product`, `layout` (`'list' | 'grid'`), `quantity`, `isFavorite` và các hàm xử lý sự kiện từ `App.js`.
- **Trải nghiệm cửa hàng hoàn chỉnh:** Tìm kiếm đồ uống, lọc theo danh mục, chuyển đổi bố cục **Danh sách ↔ Lưới 2 cột**, xem chi tiết chọn Size M/L & đá, và giỏ hàng tính tổng tiền tự động.

![Tổng quan giao diện ProductApp](./images/01_tong_quan_productapp.png)

---

## 2. Chi tiết các dòng code & Hình ảnh thay đổi giao diện

### 2.1. Component `ProductCard` tái sử dụng qua `props` ([components/ProductCard.js](./components/ProductCard.js))

Component `ProductCard` nhận toàn bộ thông tin và callback thông qua `props`, hiển thị ảnh sản phẩm (`<Image source={product.image} />`), badge nổi (`Best Seller`, `Mới`), nút yêu thích (`♥`), tên, mô tả, giá bán / giá gốc và bộ điều khiển số lượng giỏ hàng:

```jsx
// components/ProductCard.js
const ProductCard = ({
  product,
  layout = 'list',
  quantity = 0,
  isFavorite = false,
  onPress,
  onAddToCart,
  onDecreaseCart,
  onToggleFavorite,
}) => {
  const isGrid = layout === 'grid';

  return (
    <TouchableOpacity
      style={[
        isGrid ? styles.gridCard : styles.listCard,
        SHADOWS.card,
        quantity > 0 && styles.cardSelected,
      ]}
      activeOpacity={0.88}
      onPress={() => onPress(product)}
    >
      <View style={isGrid ? styles.gridImgWrap : styles.listImgWrap}>
        <Image
          source={product.image}
          style={isGrid ? styles.gridImg : styles.listImg}
          resizeMode="cover"
        />
        {product.badge ? (
          <View style={styles.badgePill}>
            <Text style={styles.badgeText}>{product.badge}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.infoCol}>
        <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
        <Text style={styles.description} numberOfLines={2}>{product.description}</Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
      </View>
    </TouchableOpacity>
  );
};
```

- **Kết xuất danh sách tái sử dụng bằng `FlatList` trong [App.js](./App.js):**

```jsx
// App.js
<FlatList
  key={layoutMode}
  data={filteredProducts}
  numColumns={layoutMode === 'grid' ? 2 : 1}
  columnWrapperStyle={layoutMode === 'grid' ? styles.gridRow : undefined}
  keyExtractor={(item) => item.id}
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
/>
```

![Component ProductCard ở chế độ Danh sách và Lưới 2 cột](./images/02_productcard_list_grid.png)

---

### 2.2. Component `Header`, Tìm kiếm, Đổi bố cục & Lọc danh mục ([components/Header.js](./components/Header.js))

Thanh `Header` tích hợp logo thương hiệu, nút giỏ hàng kèm badge số lượng (`cartBadge`), thanh tìm kiếm `TextInput`, nút chuyển bố cục `☰ / ⊞` và danh sách chip lọc 6 loại đồ uống:

```jsx
// components/Header.js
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
```

![Component Header, tìm kiếm và lọc danh mục](./images/03_header_search_filter.png)

---

### 2.3. Tương tác Chi tiết sản phẩm & Giỏ hàng ([ProductDetailModal.js](./components/ProductDetailModal.js), [CartModal.js](./components/CartModal.js))

- **Trong [components/ProductDetailModal.js](./components/ProductDetailModal.js):** Cho phép chọn kích cỡ (`Size M`, `Size L +8.000đ`), chọn mức đá (`Ít đá`, `Vừa đá`, `Đá riêng`) và xem thông tin dinh dưỡng (`calories`, `prepTime`).
- **Trong [components/CartModal.js](./components/CartModal.js):** Hiển thị danh sách món đã chọn, tăng/giảm số lượng, tính tổng tiền `totalPrice` và xác nhận đặt món.

```jsx
// App.js — Thanh giỏ hàng nổi phía dưới màn hình
{cartSummary.count > 0 && (
  <View style={styles.cartBarOuter}>
    <TouchableOpacity
      style={[styles.cartBar, SHADOWS.floating]}
      onPress={() => setCartVisible(true)}
    >
      <View style={styles.cartCountPill}>
        <Text style={styles.cartCountText}>{cartSummary.count}</Text>
      </View>
      <Text style={styles.cartBarLabel}>Xem giỏ hàng</Text>
      <Text style={styles.cartBarTotal}>{formatPrice(cartSummary.total)}</Text>
    </TouchableOpacity>
  </View>
)}
```

![Tương tác ProductDetailModal và CartModal](./images/04_detail_cart_modal.png)

---

## 3. Cấu trúc thư mục `Bt03`

```text
React-Native/
└── Bai02/
    └── Bt03/
        ├── App.js                         # FlatList kết xuất ProductCard & quản lý giỏ hàng
        ├── Readme.md                      # Tài liệu mô tả ProductApp
        ├── assets/                        # 7 ảnh đồ uống (PNG) cho 7 sản phẩm
        │   ├── drink_cacao.png
        │   ├── drink_caramel.png
        │   ├── drink_coldbrew.png
        │   ├── drink_matcha.png
        │   ├── drink_peach.png
        │   ├── drink_pistachio.png
        │   └── drink_tonic.png
        ├── data/
        │   └── products.js                # Danh sách 7 sản phẩm, danh mục & formatPrice
        ├── styles/
        │   └── theme.js                   # Bảng màu Espresso & Cream + SHADOWS
        ├── components/
        │   ├── Header.js                  # Tìm kiếm, giỏ hàng, đổi Layout & lọc danh mục
        │   ├── ProductCard.js             # Component tái sử dụng nhận dữ liệu qua props
        │   ├── ProductDetailModal.js      # Modal chi tiết chọn Size & lượng đá
        │   └── CartModal.js               # Modal giỏ hàng & thanh toán
        └── images/                        # Hình ảnh minh họa các component
            ├── 01_tong_quan_productapp.png
            ├── 02_productcard_list_grid.png
            ├── 03_header_search_filter.png
            └── 04_detail_cart_modal.png
```

---

## 4. Hướng dẫn chạy `ProductApp` 

1. Truy cập liên kết Expo Snack: https://snack.expo.dev/@quochoang/productapp
2. Chọn khung xem trước Web, Android hoặc iOS ở phía bên phải trình soạn thảo (hoặc quét mã QR bằng ứng dụng Expo Go trên điện thoại).
