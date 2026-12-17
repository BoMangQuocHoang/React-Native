import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import TravelHeader from '../components/TravelHeader';
import CategoryList from '../components/CategoryList';
import DestinationCard from '../components/DestinationCard';
import { APP_INFO, CATEGORIES, DESTINATIONS } from '../data/destinations';
import { useTravel } from '../context/TravelContext';
import { COLORS, SHADOWS } from '../styles/theme';

const HomeScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const { favoriteIds, isFavorite, toggleFavorite, formatPrice } = useTravel();

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DESTINATIONS.filter((item) => {
      const matchCategory =
        selectedCategory === 'Tất cả' ||
        item.category === selectedCategory ||
        item.tags.includes(selectedCategory);

      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);

      return matchCategory && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const openDetail = (destination) => {
    navigation.navigate('DestinationDetail', { destination });
  };

  const openDrawer = () => {
    navigation.getParent()?.openDrawer?.();
  };

  const renderHeader = () => (
    <View>
      <TravelHeader
        eyebrow="TRAVELLINGAPP · WANDERVIET"
        title="Khám phá Việt Nam"
        subtitle="8 điểm đến biểu tượng & di sản thiên nhiên"
        onOpenDrawer={openDrawer}
        rightBadgeCount={favoriteIds.length}
        onPressRight={() => navigation.navigate('FavoritesTab')}
      />

      {/* Featured Travel Banner */}
      <Pressable
        onPress={() => openDetail(DESTINATIONS[0])}
        style={({ pressed }) => [
          styles.bannerCard,
          SHADOWS.hero,
          pressed && styles.bannerPressed,
        ]}
      >
        <Image
          source={APP_INFO.bannerImage}
          style={styles.bannerImage}
          resizeMode="cover"
        />
        <View style={styles.bannerScrim} />

        <View style={styles.bannerContent}>
          <View style={styles.bannerTopRow}>
            <View style={styles.bannerBadge}>
              <Ionicons name="compass" size={12} color="#FDE68A" />
              <Text style={styles.bannerBadgeText}>{APP_INFO.bannerBadge}</Text>
            </View>
            <View style={styles.bannerStat}>
              <Text style={styles.bannerStatText}>★ 4.9 · Top Tour</Text>
            </View>
          </View>

          <View>
            <Text style={styles.bannerTitle}>{APP_INFO.bannerTitle}</Text>
            <Text style={styles.bannerSubtitle} numberOfLines={2}>
              {APP_INFO.bannerSubtitle}
            </Text>

            <View style={styles.bannerCta}>
              <Text style={styles.bannerCtaText}>Khám phá Vịnh Hạ Long</Text>
              <Ionicons name="arrow-forward" size={14} color={COLORS.primaryDark} />
            </View>
          </View>
        </View>
      </Pressable>

      {/* Search Bar */}
      <View style={[styles.searchBox, SHADOWS.card]}>
        <Ionicons name="search-outline" size={19} color={COLORS.inkMuted} />
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Tìm Hội An, Phú Quốc, Đà Lạt, Sa Pa..."
          placeholderTextColor={COLORS.inkMuted}
          style={styles.searchInput}
        />
        {searchQuery.length > 0 ? (
          <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={COLORS.inkMuted} />
          </Pressable>
        ) : null}
      </View>

      {/* Category Filter */}
      <CategoryList
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Section Title */}
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Địa điểm nổi bật</Text>
          <Text style={styles.sectionSub}>
            Nhấn vào thẻ để xem chi tiết hành trình
          </Text>
        </View>
        <View style={styles.countPill}>
          <Text style={styles.countText}>
            {filteredDestinations.length} địa điểm
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <FlatList
        data={filteredDestinations}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <DestinationCard
              destination={item}
              isFavorite={isFavorite(item.id)}
              onToggleFavorite={toggleFavorite}
              onPress={openDetail}
              priceText={formatPrice(item.priceVND)}
            />
          </View>
        )}
        ListEmptyComponent={
          <View style={[styles.emptyBox, SHADOWS.card]}>
            <Ionicons name="map-outline" size={38} color={COLORS.primary} />
            <Text style={styles.emptyTitle}>Không tìm thấy địa điểm phù hợp</Text>
            <Text style={styles.emptySub}>
              Thử đổi từ khóa tìm kiếm hoặc chọn lại danh mục "Tất cả".
            </Text>
            <Pressable
              onPress={() => {
                setSelectedCategory('Tất cả');
                setSearchQuery('');
              }}
              style={styles.resetBtn}
            >
              <Text style={styles.resetBtnText}>Hiển thị tất cả 8 địa điểm</Text>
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
    paddingBottom: 26,
  },
  bannerCard: {
    marginHorizontal: 18,
    height: 212,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 16,
    backgroundColor: COLORS.primaryDark,
  },
  bannerPressed: {
    transform: [{ scale: 0.985 }],
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(6, 36, 34, 0.46)',
  },
  bannerContent: {
    ...StyleSheet.absoluteFillObject,
    padding: 18,
    justifyContent: 'space-between',
  },
  bannerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(17, 28, 27, 0.68)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  bannerBadgeText: {
    color: '#FEF3C7',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginLeft: 5,
  },
  bannerStat: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  bannerStatText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
    lineHeight: 27,
    letterSpacing: -0.3,
  },
  bannerSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
    marginBottom: 12,
  },
  bannerCta: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  bannerCtaText: {
    color: COLORS.primaryDark,
    fontSize: 12,
    fontWeight: '800',
    marginRight: 6,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    marginHorizontal: 18,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    marginLeft: 9,
    fontSize: 14,
    color: COLORS.ink,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.ink,
  },
  sectionSub: {
    fontSize: 12,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  countPill: {
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  countText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
  },
  cardWrapper: {
    paddingHorizontal: 18,
  },
  emptyBox: {
    marginHorizontal: 18,
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 26,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 10,
  },
  emptySub: {
    fontSize: 13,
    color: COLORS.inkMuted,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 19,
  },
  resetBtn: {
    marginTop: 16,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  resetBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});

export default HomeScreen;
