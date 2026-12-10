import React from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const QuickStartModal = ({
  visible,
  onClose,
  onSearchMode,
  onPasteMode,
  onCreateMode,
}) => {
  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          {/* Ảnh AI minh họa tai nghe phát sáng */}
          <Image
            source={require('../assets/ai_hero_headphones.jpg')}
            style={styles.heroImg}
            resizeMode="cover"
          />

          <View style={styles.body}>
            <Text style={styles.title}>👋 Bắt đầu nghe truyện</Text>
            <Text style={styles.subtitle}>
              Chỉ vài bước là nghe được. Bạn muốn bắt đầu thế nào?
            </Text>

            <TouchableOpacity style={styles.optionCard} onPress={onSearchMode}>
              <View style={[styles.iconBox, { backgroundColor: '#4c1d95' }]}>
                <Text style={styles.iconText}>🔍</Text>
              </View>
              <View style={styles.optionTextCol}>
                <Text style={styles.optionTitle}>Tìm truyện để nghe</Text>
                <Text style={styles.optionSub}>
                  Gõ tên truyện, chọn web, bấm nghe
                </Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.optionCard} onPress={onPasteMode}>
              <View style={[styles.iconBox, { backgroundColor: '#78350f' }]}>
                <Text style={styles.iconText}>📋</Text>
              </View>
              <View style={styles.optionTextCol}>
                <Text style={styles.optionTitle}>Tôi đã có link truyện</Text>
                <Text style={styles.optionSub}>
                  Dán link 1 chương là AI đọc ngay
                </Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.optionCard} onPress={onCreateMode}>
              <View style={[styles.iconBox, { backgroundColor: '#1e3a8a' }]}>
                <Text style={styles.iconText}>✨</Text>
              </View>
              <View style={styles.optionTextCol}>
                <Text style={styles.optionTitle}>Tự sáng tác bằng AI</Text>
                <Text style={styles.optionSub}>
                  Nhập ý tưởng để AI dựng cốt truyện & đọc audio
                </Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.laterBtn} onPress={onClose}>
              <Text style={styles.laterText}>Để sau</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default QuickStartModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 8, 18, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#121c30',
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#253552',
  },
  heroImg: {
    width: '100%',
    height: 155,
  },
  body: {
    padding: 18,
  },
  title: {
    color: '#ffffff',
    fontSize: 18.5,
    fontWeight: '900',
    textAlign: 'center',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 12.5,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 16,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a263e',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#283858',
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 18,
  },
  optionTextCol: {
    flex: 1,
  },
  optionTitle: {
    color: '#f8fafc',
    fontSize: 14,
    fontWeight: '800',
  },
  optionSub: {
    color: '#94a3b8',
    fontSize: 11.5,
    marginTop: 2,
  },
  chevron: {
    color: '#64748b',
    fontSize: 22,
    fontWeight: '700',
  },
  laterBtn: {
    marginTop: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2b3b5c',
    paddingVertical: 11,
    alignItems: 'center',
  },
  laterText: {
    color: '#cbd5e1',
    fontSize: 13.5,
    fontWeight: '700',
  },
});
