import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import TravelHeader from '../components/TravelHeader';
import FavoriteCard from '../components/FavoriteCard';
import { useTravel } from '../context/TravelContext';
import { COLORS, SHADOWS } from '../styles/theme';

const FavoritesScreen = ({ navigation }) => {
  const {
    favoriteDestinations,
    removeFavorite,
    clearFavorites,
    formatPrice,
  } = useTravel();

  const totalBudgetVND = favoriteDestinations.reduce(
    (sum, item) => sum + item.priceVND,
    0
  );

  const openDrawer = () => {
    navigation.getParent()?.openDrawer?.();
  };

  const openDetail = (destination) => {
    navigation.navigate('DestinationDetail', { destination });
  };

  const renderHeader = () => (
    <View>
      <TravelHeader
        eyebrow="BỘ SƯU TẬP CỦA BẠN"
        title="Địa điểm Yêu thích"
        subtitle={`${favoriteDestinations.length} điểm đến đã lưu cho hành trình sắp tới`}
        onOpenDrawer={openDrawer}
        rightBadgeCount={favoriteDestinations.length}
        onPressRight={() => navigation.navigate('ProfileTab')}
      />

      {favoriteDestinations.length > 0 ? (
        <View style={[styles.summaryCard, SHADOWS.elevated]}>
          <View style={styles.summaryLeft}>
            <Text style={styles.summaryLabel}>DỰ KIẾN TRỌN BỘ SƯU TẬP</Text>
            <Text style={styles.summaryValue}>{formatPrice(totalBudgetVND)}</Text>
            <Text style={styles.summaryHint}>
              Bao gồm {favoriteDestinations.length} hành trình đã chọn
            </Text>
          </View>

          <Pressable
            onPress={clearFavorites}
            style={({ pressed }) => [
              styles.clearBtn,
              pressed && styles.clearBtnPressed,
            ]}
          >
            <Ionicons name="trash-outline" size={15} color="#FFFFFF" />
            <Text style={styles.clearBtnText}>Xóa hết</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <FlatList
        data={favoriteDestinations}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <FavoriteCard
              destination={item}
              onPress={openDetail}
              onRemove={removeFavorite}
              priceText={formatPrice(item.priceVND)}
            />
          </View>
        )}
        ListEmptyComponent={
          <View style={[styles.emptyCard, SHADOWS.card]}>
            <View style={styles.emptyIconCircle}>
              <Ionicons name="heart-outline" size={34} color={COLORS.heart} />
            </View>
            <Text style={styles.emptyTitle}>Chưa có địa điểm yêu thích</Text>
            <Text style={styles.emptySub}>
              Hãy nhấn biểu tượng trái tim trên bất kỳ điểm đến nào ở Trang chủ để
              lưu vào danh sách mơ ước của bạn.
            </Text>
            <Pressable
              onPress={() => navigation.navigate('HomeTab')}
              style={styles.exploreBtn}
            >
              <Text style={styles.exploreBtnText}>Khám phá điểm đến →</Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  listContent: {
    paddingBottom: 28,
  },
  summaryCard: {
    marginHorizontal: 18,
    marginBottom: 16,
    borderRadius: 20,
    backgroundColor: COLORS.primaryDark,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryLeft: {
    flex: 1,
    marginRight: 12,
  },
  summaryLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    color: '#B3DCD6',
  },
  summaryValue: {
    fontSize: 21,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 4,
  },
  summaryHint: {
    fontSize: 12,
    color: '#D1FAE5',
    marginTop: 2,
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  clearBtnPressed: {
    opacity: 0.85,
  },
  clearBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 5,
  },
  cardWrap: {
    paddingHorizontal: 18,
  },
  emptyCard: {
    marginHorizontal: 18,
    marginTop: 12,
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 28,
    alignItems: 'center',
  },
  emptyIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.heartSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.ink,
  },
  emptySub: {
    fontSize: 13,
    color: COLORS.inkSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 6,
  },
  exploreBtn: {
    marginTop: 18,
    backgroundColor: COLORS.primary,
    borderRadius: 13,
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  exploreBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
});

export default FavoritesScreen;
