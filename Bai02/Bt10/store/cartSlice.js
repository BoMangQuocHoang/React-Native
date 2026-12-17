import { createSlice } from '@reduxjs/toolkit';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../styles/theme';

const PROMO_RULES = {
  AETHER10: {
    code: 'AETHER10',
    label: 'Giảm 10% toàn bộ đơn hàng',
    type: 'percent',
    value: 0.1,
  },
  FREESHIP: {
    code: 'FREESHIP',
    label: 'Miễn phí vận chuyển hỏa tốc',
    type: 'shipping',
    value: 1,
  },
};

const initialState = {
  items: [],
  promoCode: null,
  lastOrder: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const {
        product,
        quantity = 1,
        selectedVariant = null,
      } = action.payload;

      const variant =
        selectedVariant ||
        (product.variants && product.variants[0]) || {
          name: 'Tiêu chuẩn',
          color: '#111318',
        };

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
          categoryLabel: product.categoryLabel,
          price: product.price,
          originalPrice: product.originalPrice || null,
          image: product.image,
          variantName: variant.name,
          variantColor: variant.color,
          quantity,
        });
      }
    },

    incrementQuantity: (state, action) => {
      const key = action.payload;
      const item = state.items.find((entry) => entry.key === key);
      if (item) {
        item.quantity += 1;
      }
    },

    decrementQuantity: (state, action) => {
      const key = action.payload;
      const index = state.items.findIndex((entry) => entry.key === key);
      if (index !== -1) {
        if (state.items[index].quantity > 1) {
          state.items[index].quantity -= 1;
        } else {
          state.items.splice(index, 1);
        }
      }
    },

    removeFromCart: (state, action) => {
      const key = action.payload;
      state.items = state.items.filter((entry) => entry.key !== key);
    },

    applyPromoCode: (state, action) => {
      const normalized = String(action.payload || '')
        .trim()
        .toUpperCase();
      if (!normalized) {
        state.promoCode = null;
        return;
      }
      if (PROMO_RULES[normalized]) {
        state.promoCode = normalized;
      }
    },

    clearPromoCode: (state) => {
      state.promoCode = null;
    },

    placeOrder: (state, action) => {
      const { customerName, phone, address, paymentMethod, note } =
        action.payload;

      const subtotal = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const totalItems = state.items.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
      const promo = state.promoCode ? PROMO_RULES[state.promoCode] : null;
      const discount =
        promo && promo.type === 'percent'
          ? Math.round(subtotal * promo.value)
          : 0;
      const qualifiesFreeShip =
        subtotal >= FREE_SHIPPING_THRESHOLD ||
        (promo && promo.type === 'shipping');
      const shippingFee =
        state.items.length === 0 || qualifiesFreeShip
          ? 0
          : STANDARD_SHIPPING_FEE;
      const grandTotal = Math.max(0, subtotal - discount + shippingFee);

      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      state.lastOrder = {
        orderCode: `AE-${randomSuffix}`,
        createdAt: 'Hôm nay · Giao dự kiến trong 24h',
        customerName,
        phone,
        address,
        paymentMethod,
        note: note || '',
        items: state.items.map((item) => ({ ...item })),
        totalItems,
        subtotal,
        discount,
        shippingFee,
        grandTotal,
        promoCode: state.promoCode,
      };

      state.items = [];
      state.promoCode = null;
    },

    clearCart: (state) => {
      state.items = [];
      state.promoCode = null;
    },
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  applyPromoCode,
  clearPromoCode,
  placeOrder,
  clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;

export const selectCartTotalQuantity = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartItemCountByProduct = (productId) => (state) =>
  state.cart.items
    .filter((item) => item.productId === productId)
    .reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotals = (state) => {
  const items = state.cart.items;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const activePromo = state.cart.promoCode
    ? PROMO_RULES[state.cart.promoCode]
    : null;
  const discount =
    activePromo && activePromo.type === 'percent'
      ? Math.round(subtotal * activePromo.value)
      : 0;
  const qualifiesFreeShip =
    subtotal >= FREE_SHIPPING_THRESHOLD ||
    (activePromo && activePromo.type === 'shipping');
  const shippingFee =
    items.length === 0 || qualifiesFreeShip ? 0 : STANDARD_SHIPPING_FEE;
  const grandTotal = Math.max(0, subtotal - discount + shippingFee);
  const remainingForFreeShip = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );

  return {
    totalQuantity,
    subtotal,
    discount,
    shippingFee,
    grandTotal,
    qualifiesFreeShip,
    remainingForFreeShip,
    activePromo,
  };
};

export const selectLastOrder = (state) => state.cart.lastOrder;
export { PROMO_RULES };
export default cartSlice.reducer;
