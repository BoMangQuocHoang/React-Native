import React, { useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { formatPrice } from '../data/products';
import { COLORS, SHADOWS } from '../styles/theme';

const SIZES = [
  { label: 'Size M (Tiêu chuẩn)', extra: 0 },
  { label: 'Size L (Lớn)', extra: 8000 },
];

const ICE_LEVELS = ['Ít đá', 'Vừa đá', 'Đá riêng'];

const ProductDetailModal = ({ visible, product, onClose, onAddWithOption }) => {
  const [sizeIdx, setSizeIdx] = useState(0);
  const [iceLevel, setIceLevel] = useState('Vừa đá');

  if (!product) return null;

  const finalPrice = product.price + SIZES[sizeIdx].extra;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.imgBox}>
              <Image
                source={product.image}
                style={styles.heroImg}
                resizeMode="cover"
              />
              <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.body}>
              <View style={styles.metaRow}>
                <Text style={styles.catTag}>{product.category}</Text>
                <Text style={styles.statsTag}>
                  ★ {product.rating} · {product.calories} · {product.prepTime}
                </Text>
              </View>

              <Text style={styles.title}>{product.name}</Text>
              <Text style={styles.desc}>{product.description}</Text>

              <Text style={styles.sectionLabel}>CHỌN KÍCH CỠ</Text>
              <View style={styles.optionRow}>
                {SIZES.map((s, idx) => {
                  const active = idx === sizeIdx;
                  return (
                    <TouchableOpacity
                      key={s.label}
                      style={[styles.optBtn, active && styles.optBtnActive]}
                      onPress={() => setSizeIdx(idx)}
                    >
                      <Text
                        style={[styles.optText, active && styles.optTextActive]}
                      >
                        {s.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.sectionLabel}>TÙY CHỌN ĐÁ</Text>
              <View style={styles.optionRow}>
                {ICE_LEVELS.map((lvl) => {
                  const active = iceLevel === lvl;
                  return (
                    <TouchableOpacity
                      key={lvl}
                      style={[styles.optBtn, active && styles.optBtnActive]}
                      onPress={() => setIceLevel(lvl)}
                    >
                      <Text
                        style={[styles.optText, active && styles.optTextActive]}
                      >
                        {lvl}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <TouchableOpacity
                style={[styles.ctaBtn, SHADOWS.floating]}
                onPress={() => {
                  onAddWithOption(product);
                  onClose();
                }}
              >
                <Text style={styles.ctaText}>
                  Thêm vào giỏ · {formatPrice(finalPrice)}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default ProductDetailModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(33, 21, 16, 0.6)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: COLORS.canvas,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '88%',
    overflow: 'hidden',
  },
  imgBox: {
    position: 'relative',
  },
  heroImg: {
    width: '100%',
    height: 240,
  },
  closeBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: COLORS.ink,
    fontSize: 15,
    fontWeight: '900',
  },
  body: {
    padding: 20,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  catTag: {
    color: COLORS.terracotta,
    fontSize: 11.5,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  statsTag: {
    color: COLORS.inkSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    color: COLORS.ink,
    fontSize: 22,
    fontWeight: '900',
  },
  desc: {
    color: COLORS.inkSecondary,
    fontSize: 13.5,
    lineHeight: 20,
    marginTop: 6,
    marginBottom: 18,
  },
  sectionLabel: {
    color: COLORS.inkMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  optBtn: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  optBtnActive: {
    backgroundColor: COLORS.espresso,
    borderColor: COLORS.espresso,
  },
  optText: {
    color: COLORS.inkSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  optTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  ctaBtn: {
    marginTop: 6,
    marginBottom: 16,
    backgroundColor: COLORS.terracotta,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },
});
