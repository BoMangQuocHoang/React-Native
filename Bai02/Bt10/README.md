# BÀI TẬP 10: ỨNG DỤNG GIỎ HÀNG MINI VỚI REDUX — `ShoppingApp`

- **Sinh viên thực hiện:** Bo Mang Quốc Hoàng (`CD-CNTT18B13`)
- **Lớp:** CĐ-CNTT18B
- **Môn học:** Lập trình Di động với React Native — Bài 2: Xây dựng giao diện ứng dụng với React Native
- **Tên bài nộp trên Expo Snack:** `ShoppingApp`
- **Link ứng dụng Expo (`ShoppingApp`):** https://snack.expo.dev/@quochoang/shoppingapp
- **Cấu trúc GitHub:** `React-Native` → `Bai02` → `Bt10`

---

## 1. Tổng quan ứng dụng mua sắm `ShoppingApp` (`Aether Studio`)

**`ShoppingApp` (`Aether Studio`)** là ứng dụng thương mại điện tử nhiều màn hình sử dụng **Redux Toolkit (`@reduxjs/toolkit`)** và **`react-redux`** để quản lý đồng bộ dữ liệu giỏ hàng xuyên suốt toàn bộ quá trình điều hướng. Giao diện được thiết kế theo phong cách **Quiet Luxury Studio Storefront** (nền đá ấm `#F7F6F2`, bề mặt thẻ trắng `#FFFFFF` viền mảnh `#E6E2D8`, sắc đen Obsidian `#111318`, điểm nhấn cam đất Copper `#C85A32`, xanh ngọc `#059669` cho trạng thái đã thêm / miễn phí vận chuyển, kết hợp **12 ảnh chụp thực tế sắc nét**).

Ứng dụng đáp ứng đầy đủ **toàn bộ yêu cầu bài thực hành**:
- **Danh sách ≥ 8 sản phẩm ([ProductListScreen.js](./screens/ProductListScreen.js) & [productsData.js](./data/productsData.js)):** Cung cấp **10 sản phẩm công nghệ & phong cách sống hiện đại** (`Sony WH-1000XM5 Studio`, `Keychron Q1 Pro RGB`, `Apple Watch Series Ultra Leather`, `Nordic Minimalist Watch S2`, `Edifier Studio Monitor R1280`, `Sony Alpha A7 II Kit 40mm`, `Atelier Brass & Matte Desk Lamp`, `Saffiano Mini Satchel Bag`, `Browline Titanium Sunglasses`, `Nike Free RN Flyknit Crimson`) kèm Hero Banner, thanh tìm kiếm (`TextInput`), bộ lọc **5 danh mục** và lưới 2 cột `FlatList`.
- **Màn hình xem chi tiết sản phẩm ([ProductDetailScreen.js](./screens/ProductDetailScreen.js)):** Hiển thị ảnh lớn, mức giảm giá, đánh giá sao, chọn **phiên bản màu sắc**, thông số kỹ thuật, điều chỉnh số lượng và thêm trực tiếp vào giỏ hàng Redux.
- **Quản lý giỏ hàng bằng Redux ([store/cartSlice.js](./store/cartSlice.js), [CartScreen.js](./screens/CartScreen.js)):**
  - Thêm sản phẩm từ nút `+` nhanh trên `ProductCard` hoặc chọn màu + số lượng trong `ProductDetail`.
  - Tăng (`+`), giảm (`−`), xóa từng sản phẩm hoặc xóa toàn bộ giỏ hàng.
  - Tự động tính **tổng số lượng**, **tạm tính**, **ưu đãi (`AETHER10` / `FREESHIP`)**, **phí vận chuyển (miễn phí từ 2.000.000 ₫)** và **tổng thanh toán**.
  - Hiển thị huy hiệu số lượng theo thời gian thực trên **`CartBadge`** khi chuyển qua lại giữa các màn hình.
- **Màn hình thanh toán giả lập ([CheckoutScreen.js](./screens/CheckoutScreen.js)):** Cho phép nhập thông tin người nhận, chọn phương thức thanh toán (`COD`, `MoMo / ZaloPay`, `Visa`), xem tóm tắt đơn và hiển thị **thông báo đặt hàng thành công** kèm mã đơn `AE-XXXX` (đồng thời tự động làm trống giỏ hàng Redux).
- **Đầy đủ 5 component bắt buộc ([components/](./components)):** `ProductCard`, `ProductDetail`, `CartItem`, `CartBadge`, `CartSummary`.

![Tổng quan giao diện ProductListScreen và ProductDetailScreen trong ShoppingApp](./images/01_tong_quan_shoppingapp.png)

---

## 2. Chi tiết các dòng code & Hình ảnh thay đổi giao diện từng Component

### 2.1. Kiến trúc Redux Store & Điều hướng nhiều màn hình ([store/index.js](./store/index.js), [store/cartSlice.js](./store/cartSlice.js), [App.js](./App.js))

Trong [App.js](./App.js), toàn bộ cây điều hướng `@react-navigation/native-stack` được bọc bởi `<Provider store={store}>` để 4 màn hình (`ProductList`, `ProductDetail`, `Cart`, `Checkout`) dùng chung một nguồn dữ liệu giỏ hàng duy nhất:

```jsx
// App.js
export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
          <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />
          <NavigationContainer>
            <Stack.Navigator
              initialRouteName="ProductList"
              screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
            >
              <Stack.Screen name="ProductList" component={ProductListScreen} />
              <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
              <Stack.Screen name="Cart" component={CartScreen} />
              <Stack.Screen name="Checkout" component={CheckoutScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </SafeAreaView>
      </SafeAreaProvider>
    </Provider>
  );
}
```

Trong [store/cartSlice.js](./store/cartSlice.js), mỗi item trong giỏ dùng khóa duy nhất `key = "${product.id}__${variant.name}"` giúp người dùng phân biệt cùng một sản phẩm ở nhiều màu sắc khác nhau. Các selector như `selectCartTotalQuantity` và `selectCartTotals` tự động tính lại toàn bộ số liệu mỗi khi `state.cart.items` hoặc `state.cart.promoCode` thay đổi:

```jsx
// store/cartSlice.js
addToCart: (state, action) => {
  const { product, quantity = 1, selectedVariant = null } = action.payload;
  const variant = selectedVariant || product.variants?.[0] || { name: 'Tiêu chuẩn', color: '#111318' };
  const itemKey = `${product.id}__${variant.name}`;
  const existing = state.items.find((item) => item.key === itemKey);

  if (existing) {
    existing.quantity += quantity;
  } else {
    state.items.push({
      key: itemKey,
      productId: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
      variantName: variant.name,
      variantColor: variant.color,
      quantity,
    });
  }
},

incrementQuantity: (state, action) => {
  const item = state.items.find((entry) => entry.key === action.payload);
  if (item) item.quantity += 1;
},

decrementQuantity: (state, action) => {
  const index = state.items.findIndex((entry) => entry.key === action.payload);
  if (index !== -1) {
    if (state.items[index].quantity > 1) {
      state.items[index].quantity -= 1;
    } else {
      state.items.splice(index, 1);
    }
  }
},

removeFromCart: (state, action) => {
  state.items = state.items.filter((entry) => entry.key !== action.payload);
},
```

---

### 2.2. Component `ProductCard`, `CartBadge` & `ProductDetail` ([components/ProductCard.js](./components/ProductCard.js), [components/CartBadge.js](./components/CartBadge.js), [components/ProductDetail.js](./components/ProductDetail.js))

1. **Trong [components/ProductCard.js](./components/ProductCard.js):**
   - Thẻ sản phẩm đọc trực tiếp số lượng đã có trong Redux bằng `useSelector(selectCartItemCountByProduct(product.id))`.
   - **Thay đổi giao diện động:**
     - Khi `inCartCount === 0`: ảnh sản phẩm chỉ hiện nhãn nổi bật + `% giảm giá`, nút thêm nhanh có nền đen `COLORS.obsidian` (`#111318`) với dấu `+`.
     - Khi `inCartCount > 0`: xuất hiện huy hiệu xanh ngọc **"Trong giỏ: {inCartCount}"** ở góc dưới ảnh và nút thêm nhanh chuyển sang nền cam đất `COLORS.copper` (`#C85A32`) kèm hiệu ứng nhấn co giãn `Animated.spring`.

```jsx
// components/ProductCard.js
const inCartCount = useSelector(selectCartItemCountByProduct(product.id));

{inCartCount > 0 && (
  <View style={styles.inCartPill}>
    <Ionicons name="checkmark-circle" size={12} color={COLORS.white} />
    <Text style={styles.inCartText}>Trong giỏ: {inCartCount}</Text>
  </View>
)}

<Pressable
  onPress={(e) => {
    e.stopPropagation();
    onQuickAdd(product);
  }}
  style={({ pressed }) => [
    styles.addButton,
    inCartCount > 0 && styles.addButtonActive,
    pressed && styles.addButtonPressed,
  ]}
>
  <Ionicons
    name={inCartCount > 0 ? 'bag-add' : 'add'}
    size={18}
    color={COLORS.white}
  />
</Pressable>
```

2. **Trong [components/CartBadge.js](./components/CartBadge.js):**
   - Lắng nghe `selectCartTotalQuantity`. Khi giỏ trống (`totalQuantity === 0`), chấm tròn số lượng được ẩn gọn.
   - Mỗi lần `totalQuantity` thay đổi, `Animated.spring` kích hoạt hiệu ứng nảy (`scale: 0.65 → 1`) và tự giới hạn hiển thị `99+` nếu vượt quá 99 sản phẩm.

```jsx
// components/CartBadge.js
const totalQuantity = useSelector(selectCartTotalQuantity);
const bounceAnim = useRef(new Animated.Value(1)).current;
const prevQtyRef = useRef(totalQuantity);

useEffect(() => {
  if (totalQuantity !== prevQtyRef.current) {
    prevQtyRef.current = totalQuantity;
    bounceAnim.setValue(0.65);
    Animated.spring(bounceAnim, {
      toValue: 1,
      friction: 4,
      tension: 140,
      useNativeDriver: true,
    }).start();
  }
}, [totalQuantity, bounceAnim]);
```

3. **Trong [components/ProductDetail.js](./components/ProductDetail.js):**
   - Cho phép chọn phiên bản màu sắc (`selectedVariant`), tăng/giảm số lượng (`quantity`) và cập nhật tổng tiền tạm tính ngay trên nút CTA (`Thêm vào giỏ · {formatCurrency(product.price * quantity)}`).
   - Khi nhấn thêm vào giỏ, trạng thái `justAdded` chuyển nút từ đen Obsidian sang xanh ngọc `#059669` với dòng **"Đã thêm vào giỏ!"** và hiển thị nút mũi tên đi thẳng tới `CartScreen`.

![Thay đổi giao diện Component ProductCard, CartBadge và ProductDetail theo trạng thái Redux](./images/02_chi_tiet_va_productcard_redux.png)

---

### 2.3. Component `CartItem` & `CartSummary` ([components/CartItem.js](./components/CartItem.js), [components/CartSummary.js](./components/CartSummary.js))

- **Trong [components/CartItem.js](./components/CartItem.js):**
  - Hiển thị ảnh sản phẩm, thương hiệu, tên, phiên bản màu đã chọn, thành tiền từng dòng (`item.price * item.quantity`) và cụm nút điều chỉnh số lượng (`−`, số lượng, `+`) cùng nút thùng rác xóa nhanh.
  - **Thay đổi giao diện thông minh:** Khi `item.quantity === 1`, nút bên trái của stepper tự động đổi biểu tượng từ dấu trừ `−` sang biểu tượng thùng rác màu đỏ `COLORS.danger` (`#DC2626`), giúp người dùng biết nhấn tiếp sẽ xóa sản phẩm khỏi giỏ.

```jsx
// components/CartItem.js
<Pressable
  onPress={() => {
    pulseRow();
    onDecrement(item.key);
  }}
  style={({ pressed }) => [styles.stepBtn, pressed && styles.stepBtnPressed]}
>
  <Ionicons
    name={item.quantity === 1 ? 'trash-outline' : 'remove'}
    size={15}
    color={item.quantity === 1 ? COLORS.danger : COLORS.ink}
  />
</Pressable>
```

- **Trong [components/CartSummary.js](./components/CartSummary.js):**
  - Nhận `totals` từ selector `selectCartTotals` để tự động hiển thị:
    - **Thanh tiến độ Freeship:** Hiển thị số tiền còn thiếu khi `< 2.000.000 ₫` (thanh cam đất) và chuyển sang xanh ngọc `"Đơn hàng đã đạt miễn phí vận chuyển hỏa tốc!"` khi đạt ngưỡng hoặc nhập mã `FREESHIP`.
    - **Ô nhập mã ưu đãi:** Hỗ trợ nhập mã `AETHER10` (giảm 10%) hoặc `FREESHIP` (miễn phí vận chuyển), tự động tính lại dòng giảm giá và tổng thanh toán.

```jsx
// components/CartSummary.js
const progressRatio = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD);

<View style={styles.progressTrack}>
  <View
    style={[
      styles.progressFill,
      {
        width: `${Math.round(progressRatio * 100)}%`,
        backgroundColor: qualifiesFreeShip ? COLORS.emerald : COLORS.copper,
      },
    ]}
  />
</View>
```

![Giao diện CartScreen trước và sau khi tăng số lượng và áp dụng mã AETHER10 trong CartItem và CartSummary](./images/03_gio_hang_cartitem_cartsummary.png)

---

### 2.4. Màn hình thanh toán giả lập & Thông báo đặt hàng thành công ([screens/CheckoutScreen.js](./screens/CheckoutScreen.js))

Khi người dùng nhấn **"Tiến hành thanh toán"** trên `CartScreen`, `CheckoutScreen` hiển thị:
1. Form thông tin người nhận (`Họ và tên`, `Số điện thoại`, `Địa chỉ nhận hàng`, `Ghi chú`).
2. Bộ chọn phương thức thanh toán (`COD`, `Ví MoMo / ZaloPay`, `Thẻ Visa / Mastercard`) với hiệu ứng viền nổi và radio indicator.
3. Danh sách rút gọn sản phẩm và component `CartSummary` ở chế độ xem trước.
4. Khi nhấn **"Đặt hàng ngay"**, action `placeOrder(...)` tạo đối tượng `lastOrder` với mã đơn `AE-XXXX`, chuyển giao diện sang màn hình **ĐẶT HÀNG THÀNH CÔNG** (bật nảy bằng `Animated.spring` + `Animated.timing`) và tự động reset `state.cart.items = []`.

```jsx
// store/cartSlice.js — placeOrder reducer
const randomSuffix = Math.floor(1000 + Math.random() * 9000);
state.lastOrder = {
  orderCode: `AE-${randomSuffix}`,
  customerName,
  phone,
  address,
  paymentMethod,
  items: state.items.map((item) => ({ ...item })),
  totalItems,
  subtotal,
  discount,
  shippingFee,
  grandTotal,
};
state.items = [];
state.promoCode = null;
```

![Màn hình CheckoutScreen và thông báo Đặt hàng thành công trong ShoppingApp](./images/04_thanh_toan_va_dat_hang_thanh_cong.png)

---

## 3. Cấu trúc thư mục `Bt10`

```text
React-Native/
└── Bai02/
    └── Bt10/
        ├── App.js                                      # Redux <Provider> & Stack Navigation 4 màn hình
        ├── package.json                                # @reduxjs/toolkit, react-redux, @react-navigation/native-stack
        ├── README.md                                   # Tài liệu mô tả chi tiết code & hình ảnh ShoppingApp
        ├── assets/                                     # 12 ảnh chụp thực tế sắc nét (JPG)
        │   ├── avatar_user.jpg                         # Ảnh đại diện Bo Mang Quốc Hoàng
        │   ├── hero_store_banner.jpg                   # Ảnh bàn làm việc công nghệ cho Hero Banner
        │   ├── prod_headphones.jpg                     # Sony WH-1000XM5 Studio
        │   ├── prod_keyboard.jpg                       # Keychron Q1 Pro RGB
        │   ├── prod_watch_ultra.jpg                    # Apple Watch Series Ultra Leather
        │   ├── prod_smartwatch.jpg                     # Nordic Minimalist Watch S2
        │   ├── prod_speaker.jpg                        # Edifier Studio Monitor R1280
        │   ├── prod_camera.jpg                         # Sony Alpha A7 II Kit 40mm
        │   ├── prod_desk_lamp.jpg                      # Atelier Brass & Matte Desk Lamp
        │   ├── prod_backpack.jpg                       # Saffiano Mini Satchel Bag
        │   ├── prod_sunglasses.jpg                     # Browline Titanium Sunglasses
        │   └── prod_sneaker.jpg                         # Nike Free RN Flyknit Crimson
        ├── store/                                      # Redux Toolkit Store
        │   ├── index.js                                # configureStore({ reducer: { cart: cartReducer } })
        │   └── cartSlice.js                            # Actions & Selectors quản lý giỏ hàng, promo, đặt hàng
        ├── data/
        │   └── productsData.js                         # 10 sản phẩm kèm thông số kỹ thuật & phiên bản màu
        ├── styles/
        │   └── theme.js                                # Bảng màu Quiet Luxury Studio, SHADOWS & formatCurrency
        ├── components/                                 # 5 component bắt buộc
        │   ├── ProductCard.js                          # Thẻ sản phẩm lưới 2 cột + nút thêm nhanh Redux
        │   ├── ProductDetail.js                        # Chi tiết sản phẩm, chọn màu sắc, số lượng & thông số
        │   ├── CartItem.js                             # Thẻ sản phẩm trong giỏ với stepper +, − và xóa
        │   ├── CartBadge.js                            # Biểu tượng giỏ hàng hiển thị số lượng kèm Spring bounce
        │   └── CartSummary.js                          # Tổng kết tự động, thanh Freeship & mã giảm giá
        ├── screens/                                    # 4 màn hình ứng dụng
        │   ├── ProductListScreen.js                    # Danh sách 10 sản phẩm, tìm kiếm, lọc danh mục
        │   ├── ProductDetailScreen.js                  # Màn hình chi tiết sản phẩm
        │   ├── CartScreen.js                           # Màn hình giỏ hàng Redux
        │   └── CheckoutScreen.js                       # Màn hình thanh toán giả lập & Đặt hàng thành công
        └── images/                                     # 4 ảnh minh họa giao diện & thay đổi component
            ├── 01_tong_quan_shoppingapp.png
            ├── 02_chi_tiet_va_productcard_redux.png
            ├── 03_gio_hang_cartitem_cartsummary.png
            └── 04_thanh_toan_va_dat_hang_thanh_cong.png
```

---

## 4. Hướng dẫn chạy & trải nghiệm `ShoppingApp`

1. Mở trực tiếp trên Expo Snack: https://snack.expo.dev/@quochoang/shoppingapp (hoặc tải thư mục `Bai02/Bt10`).
2. Trên **`ProductListScreen`**, tìm kiếm hoặc lọc theo danh mục (`Âm thanh`, `Góc làm việc`, `Đồng hồ & Kính`, `Phong cách sống`), bấm nút **`+`** trên `ProductCard` để thêm nhanh hoặc chạm vào thẻ để mở **`ProductDetailScreen`**.
3. Trong **`ProductDetailScreen`**, chọn phiên bản màu, tăng/giảm số lượng rồi bấm **"Thêm vào giỏ"**, quan sát **`CartBadge`** ở góc trên bên phải tự động cập nhật và bật nảy.
4. Nhấn vào **`CartBadge`** (hoặc thanh giỏ hàng nổi phía dưới) để mở **`CartScreen`**, thử tăng/giảm số lượng, xóa sản phẩm hoặc nhập mã **`AETHER10`** / **`FREESHIP`** để xem **`CartSummary`** tự động tính lại toàn bộ đơn hàng.
5. Nhấn **"Tiến hành thanh toán"** để chuyển sang **`CheckoutScreen`**, điền thông tin nhận hàng, chọn phương thức thanh toán và bấm **"Đặt hàng ngay"** để xem thông báo **Đặt hàng thành công** và giỏ hàng Redux được làm mới tự động.
